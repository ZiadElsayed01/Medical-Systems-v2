import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const contactInfoIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const createContactInfoBodySchema = z.object({
  address: z.string().trim().min(1, "Address is required"),
  lan: z.string().trim().default(""),
  lat: z.string().trim().default(""),
  email: z.string().trim().email("Valid email is required").or(z.literal("")).default(""),
  fax: z.string().trim().default(""),
  phone: z.string().trim().default(""),
});

export const updateContactInfoBodySchema = createContactInfoBodySchema.partial();

export type CreateContactInfoBody = z.infer<typeof createContactInfoBodySchema>;
export type UpdateContactInfoBody = z.infer<typeof updateContactInfoBodySchema>;
