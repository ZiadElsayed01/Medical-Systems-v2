import type { Request, Response } from "express";
import {
  sendCreated,
  sendPaginated,
  sendSuccess,
} from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { companyService } from "./company.service";
import type { CreateCompanyBody, UpdateCompanyBody } from "./company.validation";

export const listCompaniesController = asyncHandler(
  async (req: Request, res: Response) => {
    const { items, meta } = await companyService.listCompanies(
      req.query as Record<string, unknown>,
    );
    res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    sendPaginated(req, res, items, meta, "Companies retrieved successfully");
  },
);

export const getCompanyByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const company = await companyService.getCompanyById(String(req.params.id));
    res.setHeader("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    sendSuccess(req, res, company, "Company retrieved successfully");
  },
);

export const createCompanyController = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await companyService.createCompany(
      req.body as CreateCompanyBody,
      req.file,
    );
    sendCreated(req, res, created, "Company created successfully");
  },
);

export const updateCompanyController = asyncHandler(
  async (req: Request, res: Response) => {
    const updated = await companyService.updateCompany(
      String(req.params.id),
      req.body as UpdateCompanyBody,
      req.file,
    );
    sendSuccess(req, res, updated, "Company updated successfully");
  },
);

export const deleteCompanyController = asyncHandler(
  async (req: Request, res: Response) => {
    await companyService.deleteCompany(String(req.params.id));
    sendSuccess(req, res, { deleted: true }, "Company deleted successfully");
  },
);
