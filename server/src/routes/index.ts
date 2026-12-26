import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { companyRoutes } from "../modules/companies/company.routes";
import { productRoutes } from "../modules/products/product.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/companies", companyRoutes);
router.use("/products", productRoutes);

export const apiV1Routes = router;
