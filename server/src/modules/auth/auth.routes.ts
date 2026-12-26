import { Router } from "express";
import {
  authenticate,
  optionalAuthenticate,
} from "../../middlewares/auth.middleware";
import { authRateLimiter } from "../../middlewares/security.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  loginController,
  logoutController,
  meController,
  registerController,
} from "./auth.controller";
import { loginBodySchema, registerBodySchema } from "./auth.validation";

const router = Router();

router.post(
  "/login",
  authRateLimiter,
  validate({ body: loginBodySchema }),
  loginController,
);

router.post(
  "/register",
  authRateLimiter,
  optionalAuthenticate,
  validate({ body: registerBodySchema }),
  registerController,
);

router.get("/me", authenticate, meController);
router.post("/logout", authenticate, logoutController);

export const authRoutes = router;
