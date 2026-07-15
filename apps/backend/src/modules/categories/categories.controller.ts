import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { categoriesService } from "./categories.service";
import type { CreateCategoryInput, UpdateCategoryInput } from "./categories.schemas";

export const categoriesController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const categories = await categoriesService.list(req.user.id);
    res.status(200).json({ categories });
  },

  async create(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const category = await categoriesService.create(req.user.id, req.body as CreateCategoryInput);
    res.status(201).json({ category });
  },

  async update(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const category = await categoriesService.update(req.user.id, req.params.id, req.body as UpdateCategoryInput);
    res.status(200).json({ category });
  },

  async archive(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await categoriesService.archive(req.user.id, req.params.id);
    res.status(204).send();
  },
};
