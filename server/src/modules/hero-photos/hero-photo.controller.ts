import type { Request, Response } from "express";
import { sendCreated, sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { heroPhotoService } from "./hero-photo.service";
import type { HeroPhotoBody } from "./hero-photo.validation";

export const getAllHeroPhotosController = asyncHandler(
  async (req: Request, res: Response) => {
    const photos = await heroPhotoService.getAllHeroPhotos();
    res.setHeader(
      "Cache-Control",
      "public, max-age=300, stale-while-revalidate=600",
    );
    sendSuccess(req, res, photos, "Hero media retrieved successfully");
  },
);

export const getHeroPhotoByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const photo = await heroPhotoService.getHeroPhotoById(String(req.params.id));
    res.setHeader(
      "Cache-Control",
      "public, max-age=300, stale-while-revalidate=600",
    );
    sendSuccess(req, res, photo, "Hero media retrieved successfully");
  },
);

export const addHeroMediaController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await heroPhotoService.addHeroMedia(
      req.file,
      req.body as HeroPhotoBody,
    );
    sendCreated(req, res, created, "Hero media uploaded successfully");
  },
);

export const updateHeroMediaController = asyncHandler(
  async (req: Request, res: Response) => {
    const updated = await heroPhotoService.updateHeroMedia(
      String(req.params.id),
      req.file,
      req.body as HeroPhotoBody,
    );
    sendSuccess(req, res, updated, "Hero media updated successfully");
  },
);

export const deleteHeroPhotoController = asyncHandler(
  async (req: Request, res: Response) => {
    await heroPhotoService.deleteHeroPhoto(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "Hero media deleted successfully");
  },
);
