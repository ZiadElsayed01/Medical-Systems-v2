import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const heroPhotoIdParamsSchema = z.object({
  id: objectIdSchema,
});

export const heroPhotoBodySchema = z.object({
  photoUrl: z.string().trim().url().optional(),
  publicId: z.string().trim().optional(),
  mediaType: z.enum(["image", "video"]).optional(),
  order: z.coerce.number().int().min(0).optional(),
});

export type HeroPhotoBody = z.infer<typeof heroPhotoBodySchema>;
