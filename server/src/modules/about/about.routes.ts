import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  createAboutController,
  deleteAboutController,
  getAboutByIdController,
  getAllAboutController,
  updateAboutController,
} from "./about.controller";
import { aboutBodySchema, aboutIdParamsSchema } from "./about.validation";

const router = Router();

router.get("/", getAllAboutController);

router.get(
  "/:id",
  validate({ params: aboutIdParamsSchema }),
  getAboutByIdController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  validate({ body: aboutBodySchema }),
  createAboutController,
);

router.put(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: aboutIdParamsSchema, body: aboutBodySchema }),
  updateAboutController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: aboutIdParamsSchema }),
  deleteAboutController,
);

export const aboutRoutes = router;
