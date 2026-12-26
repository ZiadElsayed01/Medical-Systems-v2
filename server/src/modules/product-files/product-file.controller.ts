import type { Request, Response } from "express";
import { sendCreated, sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { productFileService } from "./product-file.service";
import type { CreateProductFileBody } from "./product-file.validation";

export const getProductFilesController = asyncHandler(
  async (req: Request, res: Response) => {
    const files = await productFileService.getFilesByProductId(
      String(req.params.productId),
    );
    sendSuccess(req, res, files, "Product files retrieved successfully");
  },
);

export const addProductFileController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await productFileService.addProductFile(
      req.body as CreateProductFileBody,
      req.file,
    );
    sendCreated(req, res, created, "Product file uploaded successfully");
  },
);

export const deleteProductFileController = asyncHandler(
  async (req: Request, res: Response) => {
    await productFileService.deleteProductFile(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "Product file deleted successfully");
  },
);
