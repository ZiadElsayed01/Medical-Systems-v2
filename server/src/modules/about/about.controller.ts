import type { Request, Response } from "express";
import { sendCreated, sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { aboutService } from "./about.service";
import type { AboutBody } from "./about.validation";

export const getAllAboutController = asyncHandler(
  async (req: Request, res: Response) => {
    const items = await aboutService.getAllAbout();
    res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=600");
    sendSuccess(req, res, items, "About records retrieved successfully");
  },
);

export const getAboutByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const item = await aboutService.getAboutById(String(req.params.id));
    sendSuccess(req, res, item, "About record retrieved successfully");
  },
);

export const createAboutController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await aboutService.createAbout(req.body as AboutBody);
    sendCreated(req, res, created, "About record created successfully");
  },
);

export const updateAboutController = asyncHandler(
  async (req: Request, res: Response) => {
    const updated = await aboutService.updateAbout(
      String(req.params.id),
      req.body as AboutBody,
    );
    sendSuccess(req, res, updated, "About record updated successfully");
  },
);

export const deleteAboutController = asyncHandler(
  async (req: Request, res: Response) => {
    await aboutService.deleteAbout(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "About record deleted successfully");
  },
);
