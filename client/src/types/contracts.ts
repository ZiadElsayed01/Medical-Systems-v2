// AUTO-GENERATED from shared/types/contracts.ts — DO NOT EDIT DIRECTLY.
// Run `npm run sync:types` in server/ after modifying shared/types/contracts.ts.

// ============================================================================
// Medical Systems — Unified Shared TypeScript Contracts
// Single source of truth for both Server (Node.js/MongoDB) & Client (Next.js)
// Run `npm run sync:types` from server/ to sync into server & client.
// ============================================================================

export type UserRole = "ADMIN" | "USER";

export type ProductStatus = "AVAILABLE" | "OUT_OF_STOCK" | "DISCONTINUED";

export type HeroMediaType = "image" | "video";

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "PAYLOAD_TOO_LARGE"
  | "REQUEST_TIMEOUT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

// --- Unified Response Envelopes ---

export interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponse<T> {
  success: true;
  message: string;
  data: T;
  timestamp: string;
  requestId: string;
}

export interface PaginatedResponse<T> {
  success: true;
  message: string;
  data: T[];
  meta: PaginationMeta;
  timestamp: string;
  requestId: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  error: {
    code: ApiErrorCode;
    details?: Record<string, string[] | string>;
  };
  timestamp: string;
  requestId: string;
}

// --- Auth ---

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: UserRole;
  user?: AuthUser;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role?: UserRole;
}

// --- Company ---

export interface CompanyDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  logoUrl: string;
  productCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

// --- Product & Media ---

export interface ProductImageDTO {
  id: string;
  productId: string;
  imageUrl: string;
  createdAt?: string;
}

export interface ProductFileDTO {
  id: string;
  name: string;
  productId: string;
  fileUrl: string;
  fileSize?: number;
  createdAt?: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  features: string;
  equipmentComponents?: string;
  options?: string;
  applications?: string;
  specificationImageUrl?: string;
  quickOverview: string;
  description: string;
  isBestSeller: boolean;
  productStatus: ProductStatus;
  companyId: string;
  companyName: string;
  moreViews: ProductImageDTO[];
  productFiles: ProductFileDTO[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProductPayload {
  name: string;
  features?: string;
  equipmentComponents?: string;
  options?: string;
  applications?: string;
  quickOverview: string;
  description: string;
  isBestSeller?: boolean;
  productStatus?: ProductStatus;
  companyId: string;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  companyId?: string;
  companyName?: string;
  isBestSeller?: boolean;
  status?: ProductStatus;
  sort?: string;
}

// --- Hero Media ---

export interface HeroPhotoDTO {
  id: string;
  photoUrl: string;
  mediaType: HeroMediaType;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

// --- About ---

export interface IntroductionDTO {
  title: string;
  subTitle: string;
  description: string;
}

export interface AboutDTO {
  id: string;
  Introduction: IntroductionDTO;
  about: string;
  managerMessage: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AboutPayload {
  Introduction: IntroductionDTO;
  about: string;
  managerMessage: string;
}

// --- Contact Info ---

export interface ContactInfoDTO {
  id: string;
  address: string;
  lan: string;
  lat: string;
  email: string;
  fax: string;
  phone: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactInfoPayload {
  address: string;
  lan: string;
  lat: string;
  email: string;
  fax: string;
  phone: string;
}

// --- Dashboard Stats ---

export interface DashboardStatsDTO {
  totalProducts: number;
  totalCompanies: number;
  totalBestSellers: number;
  totalHeroMedia: number;
  productsByStatus: Record<ProductStatus, number>;
  productsPerCompany: Array<{
    companyId: string;
    companyName: string;
    count: number;
  }>;
}

// --- Upload Signature (for direct cloud uploads on Vercel > 4.5MB) ---

export interface UploadSignatureDTO {
  provider: "cloudinary" | "local";
  cloudName?: string;
  apiKey?: string;
  timestamp?: number;
  signature?: string;
  folder?: string;
  uploadUrl?: string;
}
