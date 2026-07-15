import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { config } from "./config/env";
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";
import { rateLimiter } from "./middleware/rateLimiter";
import { asyncHandler } from "./lib/asyncHandler";
import { authRoutes } from "./modules/auth/auth.routes";
import { userRoutes } from "./modules/users/users.routes";
import { categoryRoutes } from "./modules/categories/categories.routes";
import { transactionRoutes } from "./modules/transactions/transactions.routes";
import { budgetRoutes } from "./modules/budgets/budgets.routes";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes";
import { analyticsRoutes } from "./modules/analytics/analytics.routes";
import { smsRoutes } from "./modules/sms/sms.routes";
import { aiRoutes } from "./modules/ai/ai.routes";
import { deviceRoutes } from "./modules/devices/devices.routes";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: config.CORS_ORIGIN }));
  app.use(express.json({ limit: "1mb" }));
  app.use(
    pinoHttp({
      autoLogging: config.NODE_ENV !== "test",
      redact: ["req.headers.authorization"],
    })
  );

  app.use(
    asyncHandler(
      rateLimiter({
        windowMs: config.RATE_LIMIT_WINDOW_MS,
        max: config.RATE_LIMIT_MAX,
        keyPrefix: "global",
      })
    )
  );

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/users", userRoutes);
  app.use("/api/v1/categories", categoryRoutes);
  app.use("/api/v1/transactions", transactionRoutes);
  app.use("/api/v1/budgets", budgetRoutes);
  app.use("/api/v1/dashboard", dashboardRoutes);
  app.use("/api/v1/analytics", analyticsRoutes);
  app.use("/api/v1/sms", smsRoutes);
  app.use("/api/v1/ai", aiRoutes);
  app.use("/api/v1/devices", deviceRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
