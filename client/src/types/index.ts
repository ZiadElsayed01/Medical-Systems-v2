export * from "./contracts";

import type {
  AboutDTO,
  AboutPayload,
  AuthResponse,
  CompanyDTO,
  ContactInfoDTO,
  ContactInfoPayload,
  CreateProductPayload,
  DashboardStatsDTO,
  HeroPhotoDTO,
  PaginationMeta,
  ProductDTO,
  ProductFileDTO,
  ProductImageDTO,
  UpdateProductPayload,
} from "./contracts";

export type Login = AuthResponse;
export type Product = ProductDTO;
export type ProductImage = ProductImageDTO;
export type ProductFilePreview = ProductFileDTO;
export type HeroPhoto = HeroPhotoDTO;
export type About = AboutDTO;
export type CreateAboutRequest = AboutPayload;
export type UpdateAboutRequest = Partial<AboutPayload>;
export type Contact = ContactInfoDTO;
export type CreateContactRequest = ContactInfoPayload;
export type UpdateContactRequest = Partial<ContactInfoPayload>;
export type CreateProductRequest = CreateProductPayload;
export type UpdateProductRequest = UpdateProductPayload;
export type DashboardStats = DashboardStatsDTO;

export interface Company extends Omit<CompanyDTO, "logoUrl"> {
  logoUrl: File | string;
}

export interface ProductFile {
  id: string;
  name: string;
  productId: string;
  fileUrl?: string;
  fileBlob?: string;
}

export type ProductBrochureRow = ProductFile | ProductFilePreview;

export interface CreateProductImageRequest {
  productId: string;
  imageBlob: File;
}

export type ProductImageEditable = {
  id: string;
  productId: string;
  imageBlob: File;
};

/** Mixed gallery: URLs from GET + local `File` rows before upload */
export type ProductGalleryImage = ProductImage | ProductImageEditable;

export interface CreateProductFileRequest {
  productId: string;
  name: string;
  fileBlob: File;
}

export type UpdateProductImageRequest = Partial<CreateProductImageRequest>;

export interface ProductPage {
  data: Product[];
  meta: PaginationMeta;
}

export interface CreateHeroPhotoRequest {
  media: File;
}

export interface CreateCompanyRequest {
  name: string;
  logo: string;
}

export type UpdateCompanyRequest = Partial<CreateCompanyRequest>;
