import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { uploadImage } from "../../middlewares/upload.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  createCompanyController,
  deleteCompanyController,
  getCompanyByIdController,
  listCompaniesController,
  updateCompanyController,
} from "./company.controller";
import {
  companyIdParamsSchema,
  createCompanyBodySchema,
  listCompaniesQuerySchema,
  updateCompanyBodySchema,
} from "./company.validation";

const router = Router();

router.get(
  "/",
  validate({ query: listCompaniesQuerySchema }),
  listCompaniesController,
);

router.get(
  "/:id",
  validate({ params: companyIdParamsSchema }),
  getCompanyByIdController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  uploadImage.single("logo"),
  validate({ body: createCompanyBodySchema }),
  createCompanyController,
);

router.put(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: companyIdParamsSchema }),
  uploadImage.single("logo"),
  validate({ body: updateCompanyBodySchema }),
  updateCompanyController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: companyIdParamsSchema }),
  deleteCompanyController,
);

export const companyRoutes = router;
