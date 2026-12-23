import { Router } from "express";
import { config } from "../config";
import { resetDatabase } from "../db";
import { badRequest, forbidden } from "../lib/errors";

// Helper endpoints for test automation. Mounted only when ENABLE_TEST_ENDPOINTS=true.
export const testRouter = Router();

testRouter.use((req, _res, next) => {
  if (config.testToken && req.headers["x-test-token"] !== config.testToken) throw forbidden("Invalid X-Test-Token");
  next();
});

testRouter.post("/reset", (_req, res) => {
  resetDatabase();
  res.json({ status: "ok", message: "Database reset to seed data" });
});

// Delays the response; useful for timeout, wait and load-test practice. Capped at 10s.
testRouter.get("/slow", async (req, res) => {
  const ms = Number(req.query.ms ?? 1000);
  if (!Number.isInteger(ms) || ms < 0 || ms > 10000) throw badRequest("ms must be an integer between 0 and 10000");
  await new Promise((r) => setTimeout(r, ms));
  res.json({ delayedMs: ms });
});
