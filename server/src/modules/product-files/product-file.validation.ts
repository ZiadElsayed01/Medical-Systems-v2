import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const productFileIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const productFileByProductParamsSchema = z.object({
  productId: objectIdSchema,
});

export const createProductFileBodySchema = z.object({
  productId: objectIdSchema,
  name: z.string().trim().min(1, "File name is required").max(260),
  fileUrl: z.string().trim().url().optional(),
  publicId: z.string().trim().optional(),
  fileSize: z.coerce.number().int().nonnegative().optional(),
});

export type CreateProductFileBody = z.infer<typeof createProductFileBodySchema>;
