export interface Login {
  token: string;
  email: string;
  role: string;
}

export interface Product {
  id: number;
  name: string;
  features: string;
  equipmentComponents?: string;
  options?: string;
  applications?: string;
  specificationImageUrl?: string;
  quickOverview: string;
  description: string;
  isBestSeller?: boolean;
  companyId: number;
  companyName: string;
  moreViews: ProductImage[];
  productFiles?: ProductFilePreview[];
}
export interface ProductFile {
  id: number;
  name: string;
  productId: number;
  fileBlob: string;
}

export interface ProductFilePreview {
  id: number;
  name: string;
  productId: number;
  fileUrl: string;
}

export type ProductBrochureRow = ProductFile | ProductFilePreview;

export interface ProductImageFile {
  id: number;
  name: string;
  productId: number;
  imageBlob: string;
}

export interface ProductImage {
  id: number;
  productId: number;
  imageUrl: string;
}

export interface CreateProductImageRequest {
  productId: number;
  imageBlob: File;
}

export type ProductImageEditable = {
  id: number;
  productId: number;
  imageBlob: File;
};

/** Mixed gallery: URLs from GET + local `File` rows before upload */
export type ProductGalleryImage = ProductImage | ProductImageEditable;

export interface Company {
  id: number;
  name: string;
  description: string;
  logoUrl: File | string;
}

export interface CreateProductRequest {
  name: string;
  features?: string;
  equipmentComponents?: string;
  options?: string;
  applications?: string;
  quickOverview: string;
  description: string;
  isBestSeller?: boolean;
  companyId: number;
}

export interface CreateProductFileRequest {
  productId: number;
  name: string;
  fileBlob: File;
}

export type UpdateProductRequest = Partial<CreateProductRequest>;
export type UpdateProductImageRequest = Partial<CreateProductImageRequest>;

export interface ProductPage {
  totalElements: number;
  totalPages: number;
  first: boolean;
  pageable: {
    paged: boolean;
    pageNumber: number;
    pageSize: number;
    offset: number;
    sort: {
      sorted: boolean;
      empty: boolean;
      unsorted: boolean;
    };
    unpaged: boolean;
  };
  size: number;
  content: Product[];
  number: number;
  sort: {
    sorted: boolean;
    empty: boolean;
    unsorted: boolean;
  };
  numberOfElements: number;
  last: boolean;
  empty: boolean;
}

export interface HeroPhoto {
  id: number;
  photoUrl: string;
  mediaType?: "image" | "video";
}

export interface CreateHeroPhotoRequest {
  media: File;
}

export interface CreateCompanyRequest {
  name: string;
  logo: string;
}

export type UpdateCompanyRequest = Partial<CreateCompanyRequest>;

export interface About {
  id: number;
  Introduction: {
    title: string;
    subTitle: string;
    description: string;
  };
  managerMessage: string;
  about: string;
}

export interface CreateAboutRequest {
  Introduction: {
    title: string;
    subTitle: string;
    description: string;
  };
  managerMessage: string;
  about: string;
}

export type UpdateAboutRequest = Partial<CreateAboutRequest>;

export interface Contact {
  id: number;
  address: string;
  lan: string;
  lat: string;
  email: string;
  fax: string;
  phone: string;
}

export interface CreateContactRequest {
  address: string;
  lan: string;
  lat: string;
  email: string;
  fax: string;
  phone: string;
}

export type UpdateContactRequest = Partial<CreateContactRequest>;
