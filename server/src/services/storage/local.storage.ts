import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { env } from "../../config/env";
import type { UploadSignatureDTO } from "../../types/contracts";
import type {
  MediaResourceType,
  StorageProvider,
  UploadedAsset,
  UploadInputFile,
} from "./storage.interface";

export class LocalStorageService implements StorageProvider {
  public readonly providerName = "local" as const;
  private readonly baseDir: string;
  private readonly publicPrefix: string;

  constructor() {
    this.baseDir = path.resolve(env.UPLOAD_DIR);
    this.publicPrefix = `${env.APP_BASE_URL.replace(/\/$/, "")}/api/uploads/`;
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
    const cleanSubFolder = subFolder
      .replace(/\\/g, "/")
      .replace(/^\/+|\/+$/g, "");
    const ext = path.extname(file.originalname) || "";
    const fileName = `${crypto.randomUUID()}${ext.toLowerCase()}`;
    const targetDir = path.join(this.baseDir, cleanSubFolder);

    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(path.join(targetDir, fileName), file.buffer);

    const relativePath = cleanSubFolder
      ? `${cleanSubFolder}/${fileName}`
      : fileName;

    return {
      url: `${this.publicPrefix}${relativePath}`,
      publicId: relativePath,
      resourceType: this.resolveResourceType(file, resourceType),
      bytes: file.size,
    };
  }

  public async deleteAsset(url: string, publicId?: string): Promise<void> {
    let relativePath = publicId;
    if (!relativePath && url && url.startsWith(this.publicPrefix)) {
      relativePath = url.slice(this.publicPrefix.length);
    }
    if (!relativePath) return;

    const resolved = path.resolve(this.baseDir, relativePath);
    // Prevent path traversal outside uploads directory
    if (!resolved.startsWith(this.baseDir)) return;

    try {
      await fs.unlink(resolved);
    } catch (error) {
      const err = error as NodeJS.ErrnoException;
      if (err.code !== "ENOENT") {
        console.warn(`[Storage:Local] Failed to delete ${resolved}:`, err.message);
      }
    }
  }

  public getSignedUploadParams(_subFolder: string): UploadSignatureDTO {
    return {
      provider: "local",
    };
  }
}
