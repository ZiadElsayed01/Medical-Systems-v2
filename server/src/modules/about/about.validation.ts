import { z } from "zod";
import { objectIdSchema } from "../../middlewares/validate.middleware";

export const aboutIdParamsSchema = z.object({
  id: objectIdSchema,
});

const introductionSchema = z.object({
  title: z.string().trim().default(""),
  subTitle: z.string().trim().default(""),
  description: z.string().trim().default(""),
});

export const aboutBodySchema = z
  .object({
    Introduction: introductionSchema.optional(),
    introduction: introductionSchema.optional(),
    about: z.string().optional().default(""),
    managerMessage: z.string().optional().default(""),
  })
  .transform((data) => ({
    Introduction: data.Introduction ?? data.introduction ?? {
      title: "",
      subTitle: "",
      description: "",
    },
    about: data.about ?? "",
    managerMessage: data.managerMessage ?? "",
  }));

export type AboutBody = z.infer<typeof aboutBodySchema>;
