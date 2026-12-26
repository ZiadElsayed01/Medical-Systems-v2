import { storageService, type UploadInputFile } from "../../services/storage";
import type { HeroMediaType, HeroPhotoDTO } from "../../types/contracts";
import { BadRequestError, NotFoundError } from "../../utils/app-error";
import { HeroPhotoModel, type IHeroPhoto } from "./hero-photo.model";
import type { HeroPhotoBody } from "./hero-photo.validation";

function toHeroPhotoDTO(
  doc: Pick<
    IHeroPhoto,
    "_id" | "photoUrl" | "mediaType" | "order" | "createdAt" | "updatedAt"
  >,
): HeroPhotoDTO {
  return {
    id: doc._id.toString(),
    photoUrl: doc.photoUrl,
    mediaType: doc.mediaType,
    order: doc.order ?? 0,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

function detectMediaType(
  file?: UploadInputFile,
  url?: string,
  explicit?: HeroMediaType,
): HeroMediaType {
  if (explicit) return explicit;
  if (file?.mimetype.startsWith("video/")) return "video";
  if (url && /\.(mp4|webm|mov|avi)(\?|$)/i.test(url)) return "video";
  return "image";
}

export class HeroPhotoService {
  async getAllHeroPhotos(): Promise<HeroPhotoDTO[]> {
    const docs = await HeroPhotoModel.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();
    return docs.map((d) => toHeroPhotoDTO(d));
  }

  async getHeroPhotoById(id: string): Promise<HeroPhotoDTO> {
    const doc = await HeroPhotoModel.findById(id).lean();
    if (!doc) {
      throw new NotFoundError(`Hero photo not found with id: ${id}`);
    }
    return toHeroPhotoDTO(doc);
  }

  async addHeroMedia(
    file?: UploadInputFile,
    body?: HeroPhotoBody,
  ): Promise<HeroPhotoDTO> {
    let photoUrl = body?.photoUrl;
    let publicId = body?.publicId;
    const mediaType = detectMediaType(file, photoUrl, body?.mediaType);

    if (file) {
      const subFolder = mediaType === "video" ? "hero_videos" : "hero_photos";
      const uploaded = await storageService.uploadBuffer(
        file,
        subFolder,
        mediaType,
      );
      photoUrl = uploaded.url;
      publicId = uploaded.publicId;
    }

    if (!photoUrl) {
      throw new BadRequestError("Hero media file or photoUrl is required");
    }

    const count = await HeroPhotoModel.countDocuments();
    const created = await HeroPhotoModel.create({
      photoUrl,
      publicId,
      mediaType,
      order: body?.order ?? count,
    });

    return toHeroPhotoDTO(created);
  }

  async updateHeroMedia(
    id: string,
    file?: UploadInputFile,
    body?: HeroPhotoBody,
  ): Promise<HeroPhotoDTO> {
    const doc = await HeroPhotoModel.findById(id);
    if (!doc) {
      throw new NotFoundError(`Hero photo not found with id: ${id}`);
    }

    if (file) {
      const oldUrl = doc.photoUrl;
      const oldPublicId = doc.publicId;
      const oldType = doc.mediaType;

      const mediaType = detectMediaType(file, undefined, body?.mediaType);
      const subFolder = mediaType === "video" ? "hero_videos" : "hero_photos";
      const uploaded = await storageService.uploadBuffer(
        file,
        subFolder,
        mediaType,
      );

      doc.photoUrl = uploaded.url;
      doc.publicId = uploaded.publicId;
      doc.mediaType = mediaType;

      if (oldUrl) {
        await storageService.deleteAsset(oldUrl, oldPublicId, oldType);
      }
    } else if (body?.photoUrl) {
      doc.photoUrl = body.photoUrl;
      doc.publicId = body.publicId ?? doc.publicId;
      doc.mediaType = detectMediaType(undefined, body.photoUrl, body.mediaType);
    }

    if (body?.order !== undefined) {
      doc.order = body.order;
    }

    const updated = await doc.save();
    return toHeroPhotoDTO(updated);
  }

  async deleteHeroPhoto(id: string): Promise<void> {
    const doc = await HeroPhotoModel.findById(id);
    if (!doc) {
      throw new NotFoundError(`Hero photo not found with id: ${id}`);
    }

    if (doc.photoUrl) {
      await storageService.deleteAsset(doc.photoUrl, doc.publicId, doc.mediaType);
    }

    await doc.deleteOne();
  }
}

export const heroPhotoService = new HeroPhotoService();
