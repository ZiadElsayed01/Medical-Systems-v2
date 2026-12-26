import path from "node:path";
import express, { Express, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import { connectDatabase, getDatabaseStatus } from "./config/database";
import { env } from "./config/env";
import { openApiSpec } from "./config/swagger";
import { globalErrorHandler, notFoundHandler } from "./middlewares/error.middleware";
import { requestIdMiddleware } from "./middlewares/request-id.middleware";
import { applySecurityMiddlewares } from "./middlewares/security.middleware";
import { requestTimeoutMiddleware } from "./middlewares/timeout.middleware";
import { apiV1Routes } from "./routes";
import { storageService } from "./services/storage";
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

  // Serve local uploads in development when local storage is active
  if (!env.isVercel && storageService.providerName === "local") {
    app.use(
      "/api/uploads",
      express.static(path.resolve(env.UPLOAD_DIR), {
        maxAge: "30d",
        immutable: true,
      }),
    );
  }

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
        storageProvider: storageService.providerName,
        uptimeSeconds: Math.round(process.uptime()),
        database: db,
      },
      db.connected ? "Service healthy" : "Database disconnected",
      db.connected ? 200 : 503,
    );
  });

  app.get("/api/docs.json", (_req: Request, res: Response) => {
    res.json(openApiSpec);
  });

  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

  app.use("/api/v1", apiV1Routes);

  app.use(notFoundHandler);
  app.use(globalErrorHandler);

  return app;
}

export const app = createApp();
