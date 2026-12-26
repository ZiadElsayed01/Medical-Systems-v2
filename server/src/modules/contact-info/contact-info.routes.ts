import { Router } from "express";
import { authenticate, requireRole } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  createContactInfoController,
  deleteContactInfoController,
  getAllContactInfoController,
  getContactInfoByIdController,
  updateContactInfoController,
} from "./contact-info.controller";
import {
  contactInfoIdParamsSchema,
  createContactInfoBodySchema,
  updateContactInfoBodySchema,
} from "./contact-info.validation";

const router = Router();

router.get("/", getAllContactInfoController);

router.get(
  "/:id",
  validate({ params: contactInfoIdParamsSchema }),
  getContactInfoByIdController,
);

router.post(
  "/",
  authenticate,
  requireRole("ADMIN"),
  validate({ body: createContactInfoBodySchema }),
  createContactInfoController,
);

router.put(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: contactInfoIdParamsSchema, body: updateContactInfoBodySchema }),
  updateContactInfoController,
);

router.delete(
  "/:id",
  authenticate,
  requireRole("ADMIN"),
  validate({ params: contactInfoIdParamsSchema }),
  deleteContactInfoController,
);

export const contactInfoRoutes = router;
