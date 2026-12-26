import mongoose from "mongoose";
import { storageService, type UploadInputFile } from "../../services/storage";
import type { ProductImageDTO } from "../../types/contracts";
import { BadRequestError, NotFoundError } from "../../utils/app-error";
import { ProductModel } from "../products/product.model";
import type { CreateProductImageBody } from "./product-image.validation";

export class ProductImageService {
  async getAllProductImages(): Promise<ProductImageDTO[]> {
    const rows = await ProductModel.aggregate<{
      id: mongoose.Types.ObjectId;
      productId: mongoose.Types.ObjectId;
      imageUrl: string;
      createdAt?: Date;
    }>([
      { $match: { "moreViews.0": { $exists: true } } },
      { $unwind: "$moreViews" },
      {
        $project: {
          _id: 0,
          id: "$moreViews._id",
          productId: "$_id",
          imageUrl: "$moreViews.imageUrl",
          createdAt: "$moreViews.createdAt",
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    return rows.map((r) => ({
      id: r.id.toString(),
      productId: r.productId.toString(),
      imageUrl: r.imageUrl,
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : undefined,
    }));
  }

  async getProductImageById(id: string): Promise<ProductImageDTO> {
    const objectId = new mongoose.Types.ObjectId(id);
    const product = await ProductModel.findOne(
      { "moreViews._id": objectId },
      { moreViews: { $elemMatch: { _id: objectId } } },
    ).lean();

    const image = product?.moreViews?.[0];
    if (!product || !image) {
      throw new NotFoundError(`Product image not found with id: ${id}`);
    }

    return {
      id: image._id.toString(),
      productId: product._id.toString(),
      imageUrl: image.imageUrl,
      createdAt: image.createdAt
        ? new Date(image.createdAt).toISOString()
        : undefined,
    };
  }

  async addProductImage(
    body: CreateProductImageBody,
    file?: UploadInputFile,
  ): Promise<ProductImageDTO> {
    const productExists = await ProductModel.exists({ _id: body.productId });
    if (!productExists) {
      throw new NotFoundError(`Product not found with id: ${body.productId}`);
    }

    let imageUrl = body.imageUrl;
    let publicId = body.publicId;

    if (file) {
      const uploaded = await storageService.uploadBuffer(
        file,
        "products/images",
        "image",
      );
      imageUrl = uploaded.url;
      publicId = uploaded.publicId;
    }

    if (!imageUrl) {
      throw new BadRequestError("Image file (imageBlob) or imageUrl is required");
    }

    const newSubdocId = new mongoose.Types.ObjectId();
    const createdAt = new Date();

    await ProductModel.updateOne(
      { _id: body.productId },
      {
        $push: {
          moreViews: {
            _id: newSubdocId,
            imageUrl,
            publicId,
            createdAt,
          },
        },
      },
    );

    return {
      id: newSubdocId.toString(),
      productId: body.productId,
      imageUrl,
      createdAt: createdAt.toISOString(),
    };
  }

  async deleteProductImage(id: string): Promise<void> {
    const objectId = new mongoose.Types.ObjectId(id);
    const product = await ProductModel.findOne(
      { "moreViews._id": objectId },
      { moreViews: { $elemMatch: { _id: objectId } } },
    ).lean();

    const image = product?.moreViews?.[0];
    if (!product || !image) {
      throw new NotFoundError(`Product image not found with id: ${id}`);
    }

    await ProductModel.updateOne(
      { _id: product._id },
      { $pull: { moreViews: { _id: objectId } } },
    );

    if (image.imageUrl) {
      await storageService.deleteAsset(image.imageUrl, image.publicId, "image");
    }
  }
}

export const productImageService = new ProductImageService();
