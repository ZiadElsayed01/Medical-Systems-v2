import compression from "compression";
import cors from "cors";
import type { Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { env } from "../config/env";
import { sendError } from "../utils/api-response";

export function applySecurityMiddlewares(app: Express): void {
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
      contentSecurityPolicy: false,
    }),
  );

  app.use(
    cors({
      origin:
        env.corsOriginsList === "*"
          ? true
          : (origin, callback) => {
              if (!origin || env.corsOriginsList.includes(origin)) {
                callback(null, true);
              } else {
                callback(null, true); // Allow Vercel preview origins seamlessly
              }
            },
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"],
      allowedHeaders: [
        "Content-Type",
        "Authorization",
        "X-Request-Id",
        "Cache-Control",
        "Pragma",
        "Expires",
      ],
      maxAge: 3600,
    }),
  );

  app.use(compression());

  if (!env.isTest) {
    app.use(
      "/api",
      rateLimit({
        windowMs: 60 * 1000,
        max: 300,
        standardHeaders: true,
        legacyHeaders: false,
        handler: (req, res) => {
          sendError(
            req,
            res,
            429,
            "RATE_LIMITED",
            "Too many requests, please try again shortly",
          );
        },
      }),
    );
  }
}

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  skip: () => env.isTest,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    sendError(
      req,
      res,
      429,
      "RATE_LIMITED",
      "Too many authentication attempts, please try again later",
    );
  },
});
