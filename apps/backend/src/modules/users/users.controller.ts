import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { usersService } from "./users.service";
import type { ChangePasswordInput, UpdateProfileInput } from "./users.schemas";

export const usersController = {
  async updateMe(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const user = await usersService.updateProfile(req.user.id, req.body as UpdateProfileInput);
    res.status(200).json({ user });
  },

  async changePassword(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await usersService.changePassword(req.user.id, req.body as ChangePasswordInput);
    res.status(204).send();
  },
};
