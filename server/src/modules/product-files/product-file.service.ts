import mongoose from "mongoose";
import { storageService, type UploadInputFile } from "../../services/storage";
import type { ProductFileDTO } from "../../types/contracts";
import { BadRequestError, NotFoundError } from "../../utils/app-error";
import { ProductModel } from "../products/product.model";
import type { CreateProductFileBody } from "./product-file.validation";

export class ProductFileService {
  async getFilesByProductId(productId: string): Promise<ProductFileDTO[]> {
    const product = await ProductModel.findById(productId)
      .select("productFiles")
      .lean();
    if (!product) {
      return [];
    }

    return (product.productFiles ?? []).map((f) => ({
      id: f._id.toString(),
      name: f.name,
      productId,
      fileUrl: f.fileUrl,
      fileSize: f.fileSize,
      createdAt: f.createdAt ? new Date(f.createdAt).toISOString() : undefined,
    }));
  }

  async addProductFile(
    body: CreateProductFileBody,
    file?: UploadInputFile,
  ): Promise<ProductFileDTO> {
    const productExists = await ProductModel.exists({ _id: body.productId });
    if (!productExists) {
      throw new NotFoundError(`Product not found with id: ${body.productId}`);
    }

    let fileUrl = body.fileUrl;
    let publicId = body.publicId;
    let fileSize = body.fileSize;

    if (file) {
      const uploaded = await storageService.uploadBuffer(
        file,
        "products/files",
        "raw",
      );
      fileUrl = uploaded.url;
      publicId = uploaded.publicId;
      fileSize = uploaded.bytes;
    }

    if (!fileUrl) {
      throw new BadRequestError("PDF file (fileBlob) or fileUrl is required");
    }

    const newSubdocId = new mongoose.Types.ObjectId();
    const createdAt = new Date();

    await ProductModel.updateOne(
      { _id: body.productId },
      {
        $push: {
          productFiles: {
            _id: newSubdocId,
            name: body.name,
            fileUrl,
            publicId,
            fileSize,
            createdAt,
          },
        },
      },
    );

    return {
      id: newSubdocId.toString(),
      name: body.name,
      productId: body.productId,
      fileUrl,
      fileSize,
      createdAt: createdAt.toISOString(),
    };
  }

  async deleteProductFile(id: string): Promise<void> {
    const objectId = new mongoose.Types.ObjectId(id);
    const product = await ProductModel.findOne(
      { "productFiles._id": objectId },
      { productFiles: { $elemMatch: { _id: objectId } } },
    ).lean();

    const fileDoc = product?.productFiles?.[0];
    if (!product || !fileDoc) {
      throw new NotFoundError(`Product file not found with id: ${id}`);
    }

    await ProductModel.updateOne(
      { _id: product._id },
      { $pull: { productFiles: { _id: objectId } } },
    );

    if (fileDoc.fileUrl) {
      await storageService.deleteAsset(fileDoc.fileUrl, fileDoc.publicId, "raw");
    }
  }
}

export const productFileService = new ProductFileService();
