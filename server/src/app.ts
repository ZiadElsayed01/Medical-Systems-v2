import express, { Express, Request, Response } from "express";
import { connectDatabase, getDatabaseStatus } from "./config/database";
import { env } from "./config/env";
import { globalErrorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { requestIdMiddleware } from "./middlewares/request-id.middleware";
import { applySecurityMiddlewares } from "./middlewares/security.middleware";
import { requestTimeoutMiddleware } from "./middlewares/timeout.middleware";
import { sendSuccess } from "./utils/api-response";

export function createApp(): Express {
  const app = express();

  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  app.use(requestIdMiddleware);
  applySecurityMiddlewares(app);
  app.use(requestTimeoutMiddleware());

  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true, limit: "2mb" }));

  // Ensure DB connection is ready on every request (essential for Vercel serverless)
  app.use(async (_req, _res, next) => {
    try {
      await connectDatabase();
      next();
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/health", (req: Request, res: Response) => {
    const db = getDatabaseStatus();
    sendSuccess(
      req,
      res,
      {
        status: db.connected ? "ok" : "degraded",
        environment: env.NODE_ENV,
        uptimeSeconds: Math.round(process.uptime()),
        database: db,
      },
      db.connected ? "Service healthy" : "Database disconnected",
      db.connected ? 200 : 503,
    );
  });

  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}

export const app = createApp();
