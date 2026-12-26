import type { Request, Response } from "express";
import { sendCreated, sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { contactInfoService } from "./contact-info.service";
import type {
  CreateContactInfoBody,
  UpdateContactInfoBody,
} from "./contact-info.validation";

export const getAllContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    const items = await contactInfoService.getAllContactInfo();
    res.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=600");
    sendSuccess(req, res, items, "Contact info retrieved successfully");
  },
);

export const getContactInfoByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const item = await contactInfoService.getContactInfoById(String(req.params.id));
    sendSuccess(req, res, item, "Contact info retrieved successfully");
  },
);

export const createContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await contactInfoService.createContactInfo(
      req.body as CreateContactInfoBody,
    );
    sendCreated(req, res, created, "Contact info created successfully");
  },
);

export const updateContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    const updated = await contactInfoService.updateContactInfo(
      String(req.params.id),
      req.body as UpdateContactInfoBody,
    );
    sendSuccess(req, res, updated, "Contact info updated successfully");
  },
);

export const deleteContactInfoController = asyncHandler(
  async (req: Request, res: Response) => {
    await contactInfoService.deleteContactInfo(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "Contact info deleted successfully");
  },
);
