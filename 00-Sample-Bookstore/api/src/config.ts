import path from "node:path";

const env = process.env;
const isProd = env.NODE_ENV === "production";

if (isProd && !env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be set when NODE_ENV=production");
}

export const config = {
  port: Number(env.PORT ?? 3000),
  jwtSecret: env.JWT_SECRET ?? "dev-only-secret-change-me",
  jwtExpiresIn: env.JWT_EXPIRES_IN ?? "2h",
  dbFile: env.DB_FILE ?? "data/bookstore.db",
  corsOrigin: (env.CORS_ORIGIN ?? "http://localhost:5173").split(","),
  // Test helper endpoints (/api/test/*). Disable them for any shared deployment.
  enableTestEndpoints: (env.ENABLE_TEST_ENDPOINTS ?? "true") === "true",
  testToken: env.TEST_TOKEN, // when set, test endpoints require header X-Test-Token
  disableRateLimit: env.DISABLE_RATE_LIMIT === "true",
  rateLimitMax: Number(env.RATE_LIMIT_MAX ?? 1000), // per minute per IP
  authRateLimitMax: Number(env.AUTH_RATE_LIMIT_MAX ?? 20), // per minute per IP
  uiDist: env.UI_DIST ?? path.resolve(__dirname, "../../ui/dist"),
};
