import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { z, type ZodSchema } from "zod";
import { ValidationError } from "../utils/app-error";

export const objectIdSchema = z
  .string()
  .trim()
  .refine((val) => mongoose.Types.ObjectId.isValid(val), {
    message: "Invalid resource ID format",
  });

interface ValidateTarget {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

export function validate(schemas: ValidateTarget) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const fieldErrors: Record<string, string[]> = {};

    const check = (
      schema: ZodSchema | undefined,
      value: unknown,
      key: "body" | "query" | "params",
    ) => {
      if (!schema) return;
      const result = schema.safeParse(value);
      if (!result.success) {
        for (const issue of result.error.issues) {
          const path = issue.path.length > 0 ? issue.path.join(".") : key;
          if (!fieldErrors[path]) fieldErrors[path] = [];
          fieldErrors[path].push(issue.message);
        }
      } else {
        // Assign parsed/coerced data back
        (req as unknown as Record<string, unknown>)[key] = result.data;
      }
    };

    check(schemas.params, req.params, "params");
    check(schemas.query, req.query, "query");
    check(schemas.body, req.body, "body");

    if (Object.keys(fieldErrors).length > 0) {
      return next(new ValidationError("Validation failed", fieldErrors));
    }

    next();
  };
}
