import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const productIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const createProductBodySchema = z.object({
  name: z.string().trim().min(1, "Product name is required").max(200),
  features: z.string().trim().optional().default(""),
  equipmentComponents: z.string().trim().optional().default(""),
  options: z.string().trim().optional().default(""),
  applications: z.string().trim().optional().default(""),
  quickOverview: z.string().trim().min(1, "Quick overview is required"),
  description: z.string().trim().min(1, "Description is required"),
  isBestSeller: z.boolean().optional().default(false),
  productStatus: z
    .enum(["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"])
    .optional()
    .default("AVAILABLE"),
  companyId: objectIdSchema,
});

export const updateProductBodySchema = createProductBodySchema.partial();

export const listProductsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  size: z.coerce.number().int().min(1).max(100).optional(),
  search: z.string().trim().optional(),
  q: z.string().trim().optional(),
  companyId: objectIdSchema.optional(),
  companyName: z.string().trim().optional(),
  company: z.string().trim().optional(),
  isBestSeller: z
    .union([z.boolean(), z.enum(["true", "false"])])
    .transform((v) => (typeof v === "boolean" ? v : v === "true"))
    .optional(),
  status: z.enum(["AVAILABLE", "OUT_OF_STOCK", "DISCONTINUED"]).optional(),
  sort: z.string().trim().optional(),
});

export const relatedProductsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(20).optional().default(6),
});

export type CreateProductBody = z.infer<typeof createProductBodySchema>;
export type UpdateProductBody = z.infer<typeof updateProductBodySchema>;
export type ListProductsQuery = z.infer<typeof listProductsQuerySchema>;
