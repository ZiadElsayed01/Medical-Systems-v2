import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const productImageIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const createProductImageBodySchema = z.object({
  productId: objectIdSchema,
  imageUrl: z.string().trim().url().optional(),
  publicId: z.string().trim().optional(),
});

export type CreateProductImageBody = z.infer<typeof createProductImageBodySchema>;
