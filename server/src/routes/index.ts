import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { companyRoutes } from "../modules/companies/company.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/companies", companyRoutes);

export const apiV1Routes = router;
