import { env } from "../../config/env";
import { CloudinaryStorageService } from "./cloudinary.storage";
import { LocalStorageService } from "./local.storage";
import type { StorageProvider } from "./storage.interface";

function createStorageService(): StorageProvider {
  const shouldUseCloudinary =
    env.STORAGE_PROVIDER === "cloudinary" ||
    (env.STORAGE_PROVIDER === "auto" && env.hasCloudinary);

  if (shouldUseCloudinary) {
    if (!env.hasCloudinary) {
      throw new Error(
        "STORAGE_PROVIDER=cloudinary requires CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET",
      );
    }
    return new CloudinaryStorageService();
  }

  if (env.isVercel) {
    console.warn(
      "[Storage] Running on Vercel without Cloudinary credentials. Configure CLOUDINARY_* env vars for persistent file uploads.",
    );
  }

  return new LocalStorageService();
}

export const storageService: StorageProvider = createStorageService();
export type { MediaResourceType, StorageProvider, UploadedAsset, UploadInputFile } from "./storage.interface";
