import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { uploadImage } from "../../middlewares/upload.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  createProductController,
  deleteProductController,
  getProductByIdController,
  getRelatedProductsController,
  listProductsController,
  updateProductController,
  uploadSpecificationImageController,
} from "./product.controller";
import {
  createProductBodySchema,
  listProductsQuerySchema,
  productIdParamsSchema,
  relatedProductsQuerySchema,
  updateProductBodySchema,
} from "./product.validation";

const router = Router();

router.get(
  "/",
  validate({ query: listProductsQuerySchema }),
  listProductsController,
);

router.get(
  "/:id/related",
  validate({ params: productIdParamsSchema, query: relatedProductsQuerySchema }),
  getRelatedProductsController,
);

router.get(
  "/:id",
  validate({ params: productIdParamsSchema }),
  getProductByIdController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  validate({ body: createProductBodySchema }),
  createProductController,
);

router.put(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: productIdParamsSchema, body: updateProductBodySchema }),
  updateProductController,
);

router.put(
  "/:id/specification-image",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: productIdParamsSchema }),
  uploadImage.single("file"),
  uploadSpecificationImageController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: productIdParamsSchema }),
  deleteProductController,
);

export const productRoutes = router;
