import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { uploadPdf } from "../../middlewares/upload.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  addProductFileController,
  deleteProductFileController,
  getProductFilesController,
} from "./product-file.controller";
import {
  createProductFileBodySchema,
  productFileByProductParamsSchema,
  productFileIdParamsSchema,
} from "./product-file.validation";

const router = Router();

router.get(
  "/product/:productId",
  validate({ params: productFileByProductParamsSchema }),
  getProductFilesController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  uploadPdf.single("fileBlob"),
  validate({ body: createProductFileBodySchema }),
  addProductFileController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: productFileIdParamsSchema }),
  deleteProductFileController,
);

export const productFileRoutes = router;
