import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { budgetsService } from "./budgets.service";
import type { ListBudgetsQuery, UpsertBudgetBodyInput } from "./budgets.schemas";

export const budgetsController = {
  async list(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const { month, year } = req.query as unknown as ListBudgetsQuery;
    const budgets = await budgetsService.list(req.user.id, month, year);
    res.status(200).json({ budgets });
  },

  async upsert(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const budget = await budgetsService.upsert(
      req.user.id,
      req.params.categoryId,
      req.body as UpsertBudgetBodyInput
    );
    res.status(200).json({ budget });
  },

  async remove(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    await budgetsService.remove(req.user.id, req.params.id);
    res.status(204).send();
  },

  async listNotifications(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const notifications = await budgetsService.listNotifications(req.user.id, req.params.id);
    res.status(200).json({ notifications });
  },
};
