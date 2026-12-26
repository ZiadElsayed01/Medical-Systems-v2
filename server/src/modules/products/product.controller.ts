import type { Request, Response } from "express";
import {
  sendCreated,
  sendPaginated,
  sendSuccess,
} from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { productService } from "./product.service";
import type {
  CreateProductBody,
  ListProductsQuery,
  UpdateProductBody,
} from "./product.validation";

export const listProductsController = asyncHandler(
  async (req: Request, res: Response) => {
    const { items, meta } = await productService.listProducts(
      req.query as unknown as ListProductsQuery,
    );
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=120");
    sendPaginated(req, res, items, meta, "Products retrieved successfully");
  },
);

export const getProductByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const product = await productService.getProductById(String(req.params.id));
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=120");
    sendSuccess(req, res, product, "Product retrieved successfully");
  },
);

export const getRelatedProductsController = asyncHandler(
  async (req: Request, res: Response) => {
    const limit = Number(req.query.limit ?? 6);
    const related = await productService.getRelatedProducts(
      String(req.params.id),
      limit,
    );
    res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    sendSuccess(req, res, related, "Related products retrieved successfully");
  },
);

export const createProductController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await productService.createProduct(
      req.body as CreateProductBody,
    );
    sendCreated(req, res, created, "Product created successfully");
  },
);

export const updateProductController = asyncHandler(
  async (req: Request, res: Response) => {
    const updated = await productService.updateProduct(
      String(req.params.id),
      req.body as UpdateProductBody,
    );
    sendSuccess(req, res, updated, "Product updated successfully");
  },
);

export const uploadSpecificationImageController = asyncHandler(
  async (req: Request, res: Response) => {
    const updated = await productService.uploadSpecificationImage(
      String(req.params.id),
      req.file,
    );
    sendSuccess(
      req,
      res,
      updated,
      "Product specification image updated successfully",
    );
  },
);

export const deleteProductController = asyncHandler(
  async (req: Request, res: Response) => {
    await productService.deleteProduct(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "Product deleted successfully");
  },
);
