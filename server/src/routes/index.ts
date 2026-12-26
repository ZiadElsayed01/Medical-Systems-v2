import { Router } from "express";
import { aboutRoutes } from "../modules/about/about.routes";
import { authRoutes } from "../modules/auth/auth.routes";
import { companyRoutes } from "../modules/companies/company.routes";
import { contactInfoRoutes } from "../modules/contact-info/contact-info.routes";
import { heroPhotoRoutes } from "../modules/hero-photos/hero-photo.routes";
import { productFileRoutes } from "../modules/product-files/product-file.routes";
import { productImageRoutes } from "../modules/product-images/product-image.routes";
import { productRoutes } from "../modules/products/product.routes";
import { statsRoutes } from "../modules/stats/stats.routes";
import { uploadRoutes } from "../modules/uploads/upload.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/companies", companyRoutes);
router.use("/products", productRoutes);
router.use("/product-images", productImageRoutes);
router.use("/product-files", productFileRoutes);
router.use("/hero-photos", heroPhotoRoutes);
router.use("/about", aboutRoutes);
router.use("/contact-info", contactInfoRoutes);
router.use("/stats", statsRoutes);
router.use("/uploads", uploadRoutes);

export const apiV1Routes = router;
