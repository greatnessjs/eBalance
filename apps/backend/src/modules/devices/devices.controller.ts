import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { devicesService } from "./devices.service";
import type { RegisterDeviceBodyInput } from "./devices.schemas";

export const devicesController = {
  async register(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await devicesService.register(req.user.id, req.body as RegisterDeviceBodyInput);
    res.status(204).send();
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await devicesService.remove(req.user.id, req.params.token);
    res.status(204).send();
  },
};
