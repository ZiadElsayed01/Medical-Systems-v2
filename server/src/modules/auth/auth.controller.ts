import type { Request, Response } from "express";
import { sendCreated, sendSuccess } from "../../utils/api-response";
import { asyncHandler } from "../../utils/async-handler";
import { authService } from "./auth.service";
import type { LoginBody, RegisterBody } from "./auth.validation";

export const loginController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await authService.login(req.body as LoginBody);
    sendSuccess(req, res, result, "Login successful");
  },
);

export const registerController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await authService.register(
      req.body as RegisterBody,
      req.user,
    );
    sendCreated(req, res, result, "User registered successfully");
  },
);

export const meController = asyncHandler(
  async (req: Request, res: Response) => {
    const user = await authService.getCurrentUser(req.user!.id);
    sendSuccess(req, res, user, "Authenticated user retrieved");
  },
);

export const logoutController = asyncHandler(
  async (req: Request, res: Response) => {
    sendSuccess(req, res, { loggedOut: true }, "Logged out successfully");
  },
);
