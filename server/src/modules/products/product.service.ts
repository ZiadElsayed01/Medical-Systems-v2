import mongoose from "mongoose";
import { storageService, type UploadInputFile } from "../../services/storage";
import type { PaginationMeta, ProductDTO } from "../../types/contracts";
import { BadRequestError, NotFoundError } from "../../utils/app-error";
import {
  buildPaginationMeta,
  escapeRegex,
  parsePagination,
  slugify,
} from "../../utils/pagination";
import { CompanyModel } from "../companies/company.model";
import { ProductModel, type IProduct } from "./product.model";
import type {
  CreateProductBody,
  ListProductsQuery,
  UpdateProductBody,
} from "./product.validation";

export function toProductDTO(
  doc: Pick<
    IProduct,
    | "_id"
    | "name"
    | "slug"
    | "features"
    | "equipmentComponents"
    | "options"
    | "applications"
    | "specificationImageUrl"
    | "quickOverview"
    | "description"
    | "isBestSeller"
    | "productStatus"
    | "companyId"
    | "companyName"
    | "moreViews"
    | "productFiles"
    | "createdAt"
    | "updatedAt"
  >,
): ProductDTO {
  const productId = doc._id.toString();
  return {
    id: productId,
    name: doc.name,
    slug: doc.slug,
    features: doc.features ?? "",
    equipmentComponents: doc.equipmentComponents ?? "",
    options: doc.options ?? "",
    applications: doc.applications ?? "",
    specificationImageUrl: doc.specificationImageUrl || undefined,
    quickOverview: doc.quickOverview,
    description: doc.description,
    isBestSeller: Boolean(doc.isBestSeller),
    productStatus: doc.productStatus ?? "AVAILABLE",
    companyId: doc.companyId.toString(),
    companyName: doc.companyName,
    moreViews: (doc.moreViews ?? []).map((img) => ({
      id: img._id.toString(),
      productId,
      imageUrl: img.imageUrl,
      createdAt: img.createdAt ? new Date(img.createdAt).toISOString() : undefined,
    })),
    productFiles: (doc.productFiles ?? []).map((file) => ({
      id: file._id.toString(),
      name: file.name,
      productId,
      fileUrl: file.fileUrl,
      fileSize: file.fileSize,
      createdAt: file.createdAt ? new Date(file.createdAt).toISOString() : undefined,
    })),
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

async function generateUniqueProductSlug(
  name: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(name) || "product";
  let candidate = base;
  let counter = 1;

  while (true) {
    const query: Record<string, unknown> = { slug: candidate };
    if (excludeId) {
      query._id = { $ne: new mongoose.Types.ObjectId(excludeId) };
    }
    const exists = await ProductModel.exists(query);
    if (!exists) return candidate;
    counter += 1;
    candidate = `${base}-${counter}`;
  }
}

export class ProductService {
  async listProducts(query: ListProductsQuery): Promise<{
    items: ProductDTO[];
    meta: PaginationMeta;
  }> {
    const { page, limit, skip, sort } = parsePagination(
      query as Record<string, unknown>,
      {
        defaultLimit: 12,
        allowedSortFields: ["createdAt", "name", "isBestSeller", "companyName"],
        defaultSort: "-createdAt",
      },
    );

    const filter: Record<string, unknown> = {};

    const searchTerm = (query.search ?? query.q ?? "").trim();
    if (searchTerm) {
      const rx = new RegExp(escapeRegex(searchTerm), "i");
      filter.$or = [
        { name: rx },
        { quickOverview: rx },
        { applications: rx },
        { companyName: rx },
      ];
    }

    if (query.companyId) {
      filter.companyId = new mongoose.Types.ObjectId(query.companyId);
    }

    const companyName = (query.companyName ?? query.company ?? "").trim();
    if (companyName) {
      filter.companyName = new RegExp(`^${escapeRegex(companyName)}$`, "i");
    }

    if (query.isBestSeller !== undefined) {
      filter.isBestSeller = query.isBestSeller;
    }

    if (query.status) {
      filter.productStatus = query.status;
    }

    const [docs, totalItems] = await Promise.all([
      ProductModel.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      ProductModel.countDocuments(filter),
    ]);

    return {
      items: docs.map((d) => toProductDTO(d)),
      meta: buildPaginationMeta(page, limit, totalItems),
    };
  }

  async getProductById(id: string): Promise<ProductDTO> {
    const product = await ProductModel.findById(id).lean();
    if (!product) {
      throw new NotFoundError(`Product not found with id: ${id}`);
    }
    return toProductDTO(product);
  }

  async getRelatedProducts(id: string, limit = 6): Promise<ProductDTO[]> {
    const product = await ProductModel.findById(id)
      .select("companyId companyName")
      .lean();
    if (!product) {
      throw new NotFoundError(`Product not found with id: ${id}`);
    }

    const related = await ProductModel.find({
      _id: { $ne: product._id },
      companyId: product.companyId,
    })
      .sort({ isBestSeller: -1, createdAt: -1 })
      .limit(limit)
      .lean();

    return related.map((d) => toProductDTO(d));
  }

  async createProduct(body: CreateProductBody): Promise<ProductDTO> {
    const company = await CompanyModel.findById(body.companyId).lean();
    if (!company) {
      throw new NotFoundError(`Company not found with id: ${body.companyId}`);
    }

    const slug = await generateUniqueProductSlug(body.name);
    const created = await ProductModel.create({
      name: body.name,
      slug,
      features: body.features ?? "",
      equipmentComponents: body.equipmentComponents ?? "",
      options: body.options ?? "",
      applications: body.applications ?? "",
      quickOverview: body.quickOverview,
      description: body.description,
      isBestSeller: Boolean(body.isBestSeller),
      productStatus: body.productStatus ?? "AVAILABLE",
      companyId: company._id,
      companyName: company.name,
    });

    return toProductDTO(created);
  }

  async updateProduct(id: string, body: UpdateProductBody): Promise<ProductDTO> {
    const product = await ProductModel.findById(id);
    if (!product) {
      throw new NotFoundError(`Product not found with id: ${id}`);
    }

    if (body.companyId && body.companyId !== product.companyId.toString()) {
      const company = await CompanyModel.findById(body.companyId).lean();
      if (!company) {
        throw new NotFoundError(`Company not found with id: ${body.companyId}`);
      }
      product.companyId = company._id;
      product.companyName = company.name;
    }

    if (body.name && body.name !== product.name) {
      product.name = body.name;
      product.slug = await generateUniqueProductSlug(body.name, id);
    }

    if (body.features !== undefined) product.features = body.features;
    if (body.equipmentComponents !== undefined)
      product.equipmentComponents = body.equipmentComponents;
    if (body.options !== undefined) product.options = body.options;
    if (body.applications !== undefined) product.applications = body.applications;
    if (body.quickOverview !== undefined)
      product.quickOverview = body.quickOverview;
    if (body.description !== undefined) product.description = body.description;
    if (body.isBestSeller !== undefined) product.isBestSeller = body.isBestSeller;
    if (body.productStatus !== undefined)
      product.productStatus = body.productStatus;

    const updated = await product.save();
    return toProductDTO(updated);
  }

  async uploadSpecificationImage(
    id: string,
    file?: UploadInputFile,
  ): Promise<ProductDTO> {
    if (!file) {
      throw new BadRequestError("Specification image file is required");
    }

    const product = await ProductModel.findById(id);
    if (!product) {
      throw new NotFoundError(`Product not found with id: ${id}`);
    }

    const oldUrl = product.specificationImageUrl;
    const oldPublicId = product.specificationImagePublicId;

    const uploaded = await storageService.uploadBuffer(
      file,
      "products/specifications",
      "image",
    );

    product.specificationImageUrl = uploaded.url;
    product.specificationImagePublicId = uploaded.publicId;
    const updated = await product.save();

    if (oldUrl) {
      await storageService.deleteAsset(oldUrl, oldPublicId, "image");
    }

    return toProductDTO(updated);
  }

  async deleteProduct(id: string): Promise<void> {
    const product = await ProductModel.findById(id);
    if (!product) {
      throw new NotFoundError(`Product not found with id: ${id}`);
    }

    const deletions: Promise<void>[] = [];
    if (product.specificationImageUrl) {
      deletions.push(
        storageService.deleteAsset(
          product.specificationImageUrl,
          product.specificationImagePublicId,
          "image",
        ),
      );
    }
    for (const img of product.moreViews ?? []) {
      deletions.push(
        storageService.deleteAsset(img.imageUrl, img.publicId, "image"),
      );
    }
    for (const file of product.productFiles ?? []) {
      deletions.push(
        storageService.deleteAsset(file.fileUrl, file.publicId, "raw"),
      );
    }

    if (deletions.length > 0) {
      await Promise.allSettled(deletions);
    }

    await product.deleteOne();
  }
}

export const productService = new ProductService();
