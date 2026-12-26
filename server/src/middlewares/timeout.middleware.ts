import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { sendError } from "../utils/api-response";

export function requestTimeoutMiddleware(customTimeoutMs?: number) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const isMultipart = req.is("multipart/form-data");
    const timeoutMs =
      customTimeoutMs ??
      (isMultipart ? env.UPLOAD_TIMEOUT_MS : env.REQUEST_TIMEOUT_MS);

    const timer = setTimeout(() => {
      if (!res.headersSent) {
        sendError(
          req,
          res,
          408,
          "REQUEST_TIMEOUT",
          `Request exceeded the ${timeoutMs}ms timeout limit`,
        );
      }
    }, timeoutMs);

    const clear = () => clearTimeout(timer);
    res.on("finish", clear);
    res.on("close", clear);

    next();
  };
}
