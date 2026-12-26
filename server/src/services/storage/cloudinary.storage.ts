import { v2 as cloudinary } from "cloudinary";
import { env } from "../../config/env";
import type { UploadSignatureDTO } from "../../types/contracts";
import type {
  MediaResourceType,
  StorageProvider,
  UploadedAsset,
  UploadInputFile,
} from "./storage.interface";

export class CloudinaryStorageService implements StorageProvider {
  public readonly providerName = "cloudinary" as const;

  constructor() {
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  }

  private resolveResourceType(
    file: UploadInputFile,
    explicit?: MediaResourceType,
  ): "image" | "video" | "raw" {
    if (explicit && explicit !== "auto") return explicit;
    if (file.mimetype.startsWith("video/")) return "video";
    if (file.mimetype.startsWith("image/")) return "image";
    return "raw";
  }

  public async uploadBuffer(
    file: UploadInputFile,
    subFolder: string,
    resourceType?: MediaResourceType,
  ): Promise<UploadedAsset> {
    const resolvedType = this.resolveResourceType(file, resourceType);
    const folder = `${env.CLOUDINARY_FOLDER}/${subFolder}`.replace(/\/+/g, "/");

    return new Promise<UploadedAsset>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resolvedType,
          use_filename: false,
          unique_filename: true,
          overwrite: false,
        },
        (error, result) => {
          if (error || !result) {
            return reject(error ?? new Error("Cloudinary upload failed"));
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            resourceType: resolvedType,
            bytes: result.bytes ?? file.size,
          });
        },
      );

      stream.end(file.buffer);
    });
  }

  public async deleteAsset(
    _url: string,
    publicId?: string,
    resourceType: "image" | "video" | "raw" = "image",
  ): Promise<void> {
    if (!publicId) return;
    try {
      await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
      });
    } catch (error) {
      console.warn(`[Storage:Cloudinary] Failed to delete ${publicId}:`, error);
    }
  }

  public getSignedUploadParams(subFolder: string): UploadSignatureDTO {
    const timestamp = Math.round(Date.now() / 1000);
    const folder = `${env.CLOUDINARY_FOLDER}/${subFolder}`.replace(/\/+/g, "/");
    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      env.CLOUDINARY_API_SECRET,
    );

    return {
      provider: "cloudinary",
      cloudName: env.CLOUDINARY_CLOUD_NAME,
      apiKey: env.CLOUDINARY_API_KEY,
      timestamp,
      signature,
      folder,
      uploadUrl: `https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/auto/upload`,
    };
  }
}
