import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { uploadImage } from "../../middlewares/upload.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  addProductImageController,
  deleteProductImageController,
  getAllProductImagesController,
  getProductImageByIdController,
} from "./product-image.controller";
import {
  createProductImageBodySchema,
  productImageIdParamsSchema,
} from "./product-image.validation";

const router = Router();

router.get("/", getAllProductImagesController);

router.get(
  "/:id",
  validate({ params: productImageIdParamsSchema }),
  getProductImageByIdController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  uploadImage.single("imageBlob"),
  validate({ body: createProductImageBodySchema }),
  addProductImageController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: productImageIdParamsSchema }),
  deleteProductImageController,
);

export const productImageRoutes = router;
