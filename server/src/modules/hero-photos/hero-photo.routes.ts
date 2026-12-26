import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { uploadHeroMedia } from "../../middlewares/upload.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  addHeroMediaController,
  deleteHeroPhotoController,
  getAllHeroPhotosController,
  getHeroPhotoByIdController,
  updateHeroMediaController,
} from "./hero-photo.controller";
import {
  heroPhotoBodySchema,
  heroPhotoIdParamsSchema,
} from "./hero-photo.validation";

const router = Router();

router.get("/", getAllHeroPhotosController);

router.get(
  "/:id",
  validate({ params: heroPhotoIdParamsSchema }),
  getHeroPhotoByIdController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  uploadHeroMedia.single("file"),
  validate({ body: heroPhotoBodySchema }),
  addHeroMediaController,
);

router.put(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: heroPhotoIdParamsSchema }),
  uploadHeroMedia.single("file"),
  validate({ body: heroPhotoBodySchema }),
  updateHeroMediaController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: heroPhotoIdParamsSchema }),
  deleteHeroPhotoController,
);

export const heroPhotoRoutes = router;
