import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { authService } from "./auth.service";
import type { LoginInput, LogoutInput, RefreshInput, RegisterInput } from "./auth.schemas";

function requestContext(req: Request) {
  return { userAgent: req.headers["user-agent"], ipAddress: req.ip };
}

export const authController = {
  async register(req: Request, res: Response) {
    const result = await authService.register(req.body as RegisterInput, requestContext(req));
    res.status(201).json(result);
  },

  async login(req: Request, res: Response) {
    const result = await authService.login(req.body as LoginInput, requestContext(req));
    res.status(200).json(result);
  },

  async refresh(req: Request, res: Response) {
    const { refreshToken } = req.body as RefreshInput;
    const result = await authService.refresh(refreshToken, requestContext(req));
    res.status(200).json(result);
  },

  async logout(req: Request, res: Response) {
    const { refreshToken } = req.body as LogoutInput;
    await authService.logout(refreshToken);
    res.status(204).send();
  },

  async logoutAll(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await authService.logoutAll(req.user.id);
    res.status(204).send();
  },

  async me(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const user = await authService.me(req.user.id);
    res.status(200).json({ user });
  },
};
