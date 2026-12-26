import type { Request, Response } from "express";
import type {
  ApiErrorCode,
  ApiErrorResponse,
  ApiResponse,
  PaginatedResponse,
  PaginationMeta,
} from "../types/contracts";

function getRequestId(req: Request): string {
  return req.requestId || "unknown";
}

export function sendSuccess<T>(
  req: Request,
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200,
): Response<ApiResponse<T>> {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
    requestId: getRequestId(req),
  });
}

export function sendCreated<T>(
  req: Request,
  res: Response,
  data: T,
  message = "Created successfully",
): Response<ApiResponse<T>> {
  return sendSuccess(req, res, data, message, 201);
}

export function sendPaginated<T>(
  req: Request,
  res: Response,
  data: T[],
  meta: PaginationMeta,
  message = "Success",
  statusCode = 200,
): Response<PaginatedResponse<T>> {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    meta,
    timestamp: new Date().toISOString(),
    requestId: getRequestId(req),
  });
}

export function sendError(
  req: Request,
  res: Response,
  statusCode: number,
  code: ApiErrorCode,
  message: string,
  details?: Record<string, string[] | string>,
): Response<ApiErrorResponse> {
  return res.status(statusCode).json({
    success: false,
    message,
    error: {
      code,
      ...(details ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
    requestId: getRequestId(req),
  });
}
