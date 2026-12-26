import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const companyIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const createCompanyBodySchema = z.object({
  name: z.string().trim().min(1, "Company name is required").max(160),
  description: z.string().trim().min(1, "Company description is required"),
  logoUrl: z.string().trim().url().optional(),
});

export const updateCompanyBodySchema = z.object({
  name: z.string().trim().min(1, "Company name is required").max(160).optional(),
  description: z.string().trim().min(1, "Company description is required").optional(),
  logoUrl: z.string().trim().url().optional(),
});

export const listCompaniesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  search: z.string().trim().optional(),
  sort: z.string().trim().optional(),
});

export type CreateCompanyBody = z.infer<typeof createCompanyBodySchema>;
export type UpdateCompanyBody = z.infer<typeof updateCompanyBodySchema>;
