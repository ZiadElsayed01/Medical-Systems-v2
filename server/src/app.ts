import express, { Express, Request, Response } from "express";
import { connectDatabase, getDatabaseStatus } from "./config/database";
import { env } from "./config/env";

export function createApp(): Express {
  const app = express();

  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true, limit: "2mb" }));

  // Ensure DB is connected for serverless invocations
  app.use(async (_req, _res, next) => {
    try {
      await connectDatabase();
      next();
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/health", (_req: Request, res: Response) => {
    const db = getDatabaseStatus();
    res.status(db.connected ? 200 : 503).json({
      success: db.connected,
      message: db.connected ? "Service healthy" : "Database disconnected",
      data: {
        status: db.connected ? "ok" : "degraded",
        environment: env.NODE_ENV,
        uptimeSeconds: Math.round(process.uptime()),
        database: db,
      },
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}

export const app = createApp();
