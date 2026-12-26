import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { storageService } from "../../services/storage";
import { sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";

const signUploadBodySchema = z.object({
  folder: z
    .enum([
      "companies",
      "hero_photos",
      "hero_videos",
      "products/specifications",
      "products/images",
      "products/files",
    ])
    .default("products/files"),
});

const router = Router();

router.post(
  "/sign",
  authenticate,
  requireRole("ADMIN"),
  validate({ body: signUploadBodySchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const { folder } = req.body as z.infer<typeof signUploadBodySchema>;
    const params = storageService.getSignedUploadParams(folder);
    sendSuccess(req, res, params, "Upload signature generated");
  }),
);

export const uploadRoutes = router;
