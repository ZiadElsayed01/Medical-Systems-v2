import type { UploadSignatureDTO } from "../../types/contracts";

export type MediaResourceType = "image" | "video" | "raw" | "auto";

export interface UploadInputFile {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
}

export interface UploadedAsset {
  url: string;
  publicId?: string;
  resourceType: "image" | "video" | "raw";
  bytes: number;
}

export interface StorageProvider {
  readonly providerName: "cloudinary" | "local";
  uploadBuffer(
    file: UploadInputFile,
    subFolder: string,
    resourceType?: MediaResourceType,
  ): Promise<UploadedAsset>;
  deleteAsset(
    url: string,
    publicId?: string,
    resourceType?: "image" | "video" | "raw",
  ): Promise<void>;
  getSignedUploadParams(subFolder: string): UploadSignatureDTO;
}
