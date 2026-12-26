import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import multer from "multer";
import { ZodError } from "zod";
import { env } from "../config/env";
import { sendError } from "../utils/api-response";
import { AppError } from "../utils/app-error";

export function notFoundHandler(req: Request, res: Response): void {
  sendError(
    req,
    res,
    404,
    "NOT_FOUND",
    `Route not found: ${req.method} ${req.originalUrl}`,
  );
}

export function globalErrorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (res.headersSent) return;

  if (err instanceof AppError) {
    sendError(req, res, err.statusCode, err.code, err.message, err.details);
    return;
  }

  if (err instanceof ZodError) {
    const details: Record<string, string[]> = {};
    for (const issue of err.issues) {
      const path = issue.path.join(".") || "request";
      if (!details[path]) details[path] = [];
      details[path].push(issue.message);
    }
    sendError(req, res, 400, "VALIDATION_ERROR", "Validation failed", details);
    return;
  }

  if (err instanceof multer.MulterError) {
    const status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    const code = err.code === "LIMIT_FILE_SIZE" ? "PAYLOAD_TOO_LARGE" : "BAD_REQUEST";
    sendError(req, res, status, code, err.message);
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    sendError(
      req,
      res,
      400,
      "BAD_REQUEST",
      `Invalid value for ${err.path}: ${String(err.value)}`,
    );
    return;
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const details: Record<string, string> = {};
    for (const [key, val] of Object.entries(err.errors)) {
      details[key] = val.message;
    }
    sendError(req, res, 400, "VALIDATION_ERROR", "Database validation failed", details);
    return;
  }

  const mongoErr = err as { code?: number; keyValue?: Record<string, unknown> };
  if (mongoErr && mongoErr.code === 11000) {
    const field = Object.keys(mongoErr.keyValue ?? {})[0] ?? "field";
    sendError(
      req,
      res,
      409,
      "CONFLICT",
      `Duplicate value for ${field}`,
      { [field]: "Already exists" },
    );
    return;
  }

  if (!env.isTest) {
    console.error(`[Error] reqId=${req.requestId}`, err);
  }

  const message =
    env.isProd || !(err instanceof Error)
      ? "An unexpected internal server error occurred"
      : err.message;

  sendError(req, res, 500, "INTERNAL_ERROR", message);
}
