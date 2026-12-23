import fs from "node:fs";
import path from "node:path";
import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { config } from "./config";
import { HttpError, notFound } from "./lib/errors";
import { openApiSpec } from "./openapi";
import { authRouter } from "./routes/auth";
import { booksRouter } from "./routes/books";
import { cartRouter } from "./routes/cart";
import { ordersRouter } from "./routes/orders";
import { testRouter } from "./routes/test";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Swagger UI needs inline scripts, so it is mounted before helmet's CSP.
  app.get("/api-docs.json", (_req, res) => res.json(openApiSpec));
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec, { customSiteTitle: "Sample Bookstore API" }));

  app.use(helmet());
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json({ limit: "100kb" }));

  const tooMany = { error: { code: "TOO_MANY_REQUESTS", message: "Too many requests, please try again later" } };
  const limiter = (max: number) =>
    config.disableRateLimit
      ? (_req: express.Request, _res: express.Response, next: express.NextFunction) => next()
      : rateLimit({ windowMs: 60_000, limit: max, standardHeaders: true, legacyHeaders: false, message: tooMany });

  app.get("/api/health", (_req, res) => res.json({ status: "ok", uptimeSeconds: Math.round(process.uptime()) }));

  app.use("/api", limiter(config.rateLimitMax));
  app.use("/api/auth/login", limiter(config.authRateLimitMax));

  app.use("/api/auth", authRouter);
  app.use("/api/books", booksRouter);
  app.use("/api/cart", cartRouter);
  app.use("/api/orders", ordersRouter);
  if (config.enableTestEndpoints) app.use("/api/test", testRouter);

  app.use("/api", () => {
    throw notFound("Endpoint");
  });

  // Serve the built React UI when present (Docker / production-style run).
  const indexHtml = path.join(config.uiDist, "index.html");
  if (fs.existsSync(indexHtml)) {
    app.use(express.static(config.uiDist));
    app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(indexHtml));
  }

  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: { code: err.code, message: err.message, details: err.details } });
      return;
    }
    if ((err as { type?: string }).type === "entity.parse.failed") {
      res.status(400).json({ error: { code: "BAD_REQUEST", message: "Malformed JSON body" } });
      return;
    }
    if ((err as { type?: string }).type === "entity.too.large") {
      res.status(413).json({ error: { code: "PAYLOAD_TOO_LARGE", message: "Request body too large" } });
      return;
    }
    console.error(err);
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Unexpected server error" } });
  };
  app.use(onError);
  return app;
}
