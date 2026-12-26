import type { Request, Response } from "express";
import { sendCreated, sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { productImageService } from "./product-image.service";
import type { CreateProductImageBody } from "./product-image.validation";

export const getAllProductImagesController = asyncHandler(
  async (req: Request, res: Response) => {
    const images = await productImageService.getAllProductImages();
    sendSuccess(req, res, images, "Product images retrieved successfully");
  },
);

export const getProductImageByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const image = await productImageService.getProductImageById(
      String(req.params.id),
    );
    sendSuccess(req, res, image, "Product image retrieved successfully");
  },
);

export const addProductImageController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await productImageService.addProductImage(
      req.body as CreateProductImageBody,
      req.file,
    );
    sendCreated(req, res, created, "Product image uploaded successfully");
  },
);

export const deleteProductImageController = asyncHandler(
  async (req: Request, res: Response) => {
    await productImageService.deleteProductImage(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "Product image deleted successfully");
  },
);
