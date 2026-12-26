import mongoose from "mongoose";
import { storageService, type UploadInputFile } from "../../services/storage";
import type { CompanyDTO, PaginationMeta } from "../../types/contracts";
import { BadRequestError, NotFoundError } from "../../utils/app-error";
import {
  buildPaginationMeta,
  escapeRegex,
  parsePagination,
  slugify,
} from "../../utils/pagination";
import { CompanyModel, type ICompany } from "./company.model";
import type { CreateCompanyBody, UpdateCompanyBody } from "./company.validation";

export function toCompanyDTO(
  doc: Pick<
    ICompany,
    "_id" | "name" | "slug" | "description" | "logoUrl" | "createdAt" | "updatedAt"
  >,
  productCount?: number,
): CompanyDTO {
  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    description: doc.description,
    logoUrl: doc.logoUrl,
    ...(productCount !== undefined ? { productCount } : {}),
    createdAt: doc.createdAt?.toISOString(),
    updatedAt: doc.updatedAt?.toISOString(),
  };
}

async function generateUniqueCompanySlug(
  name: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(name) || "company";
  let candidate = base;
  let counter = 1;

  while (true) {
    const query: Record<string, unknown> = { slug: candidate };
    if (excludeId) {
      query._id = { $ne: new mongoose.Types.ObjectId(excludeId) };
    }
    const exists = await CompanyModel.exists(query);
    if (!exists) return candidate;
    counter += 1;
    candidate = `${base}-${counter}`;
  }
}

export class CompanyService {
  async listCompanies(query: Record<string, unknown>): Promise<{
    items: CompanyDTO[];
    meta: PaginationMeta;
  }> {
    const { page, limit, skip, sort } = parsePagination(query, {
      defaultLimit: 100,
      allowedSortFields: ["createdAt", "name"],
      defaultSort: "name",
    });

    const filter: Record<string, unknown> = {};
    if (typeof query.search === "string" && query.search.trim()) {
      const rx = new RegExp(escapeRegex(query.search.trim()), "i");
      filter.$or = [{ name: rx }, { description: rx }];
    }

    const [docs, totalItems] = await Promise.all([
      CompanyModel.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      CompanyModel.countDocuments(filter),
    ]);

    return {
      items: docs.map((doc) => toCompanyDTO(doc)),
      meta: buildPaginationMeta(page, limit, totalItems),
    };
  }

  async getCompanyById(id: string): Promise<CompanyDTO> {
    const company = await CompanyModel.findById(id).lean();
    if (!company) {
      throw new NotFoundError(`Company not found with id: ${id}`);
    }
    return toCompanyDTO(company);
  }

  async createCompany(
    body: CreateCompanyBody,
    logoFile?: UploadInputFile,
  ): Promise<CompanyDTO> {
    let logoUrl = body.logoUrl;
    let logoPublicId: string | undefined;

    if (logoFile) {
      const uploaded = await storageService.uploadBuffer(
        logoFile,
        "companies",
        "image",
      );
      logoUrl = uploaded.url;
      logoPublicId = uploaded.publicId;
    }

    if (!logoUrl) {
      throw new BadRequestError("Company logo is required");
    }

    const slug = await generateUniqueCompanySlug(body.name);
    const created = await CompanyModel.create({
      name: body.name,
      slug,
      description: body.description,
      logoUrl,
      logoPublicId,
    });

    return toCompanyDTO(created);
  }

  async updateCompany(
    id: string,
    body: UpdateCompanyBody,
    logoFile?: UploadInputFile,
  ): Promise<CompanyDTO> {
    const company = await CompanyModel.findById(id);
    if (!company) {
      throw new NotFoundError(`Company not found with id: ${id}`);
    }

    const nameChanged = Boolean(body.name && body.name !== company.name);

    if (body.name) {
      company.name = body.name;
      company.slug = await generateUniqueCompanySlug(body.name, id);
    }
    if (body.description !== undefined) {
      company.description = body.description;
    }

    if (logoFile) {
      const oldUrl = company.logoUrl;
      const oldPublicId = company.logoPublicId;
      const uploaded = await storageService.uploadBuffer(
        logoFile,
        "companies",
        "image",
      );
      company.logoUrl = uploaded.url;
      company.logoPublicId = uploaded.publicId;

      if (oldUrl) {
        await storageService.deleteAsset(oldUrl, oldPublicId, "image");
      }
    } else if (body.logoUrl) {
      company.logoUrl = body.logoUrl;
    }

    const updated = await company.save();

    // Keep denormalized companyName synchronized across all products
    if (nameChanged && mongoose.models.Product) {
      await mongoose.models.Product.updateMany(
        { companyId: updated._id },
        { $set: { companyName: updated.name } },
      );
    }

    return toCompanyDTO(updated);
  }

  async deleteCompany(id: string): Promise<void> {
    const company = await CompanyModel.findById(id);
    if (!company) {
      throw new NotFoundError(`Company not found with id: ${id}`);
    }

    // Cascade delete all products and their uploaded assets
    if (mongoose.models.Product) {
      const products = await mongoose.models.Product.find({
        companyId: company._id,
      }).lean<
        Array<{
          specificationImageUrl?: string;
          specificationImagePublicId?: string;
          moreViews?: Array<{ imageUrl: string; publicId?: string }>;
          productFiles?: Array<{ fileUrl: string; publicId?: string }>;
        }>
      >();

      const deletions: Promise<void>[] = [];
      for (const product of products) {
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
      }

      if (deletions.length > 0) {
        await Promise.allSettled(deletions);
      }

      await mongoose.models.Product.deleteMany({ companyId: company._id });
    }

    if (company.logoUrl) {
      await storageService.deleteAsset(
        company.logoUrl,
        company.logoPublicId,
        "image",
      );
    }

    await company.deleteOne();
  }
}

export const companyService = new CompanyService();
