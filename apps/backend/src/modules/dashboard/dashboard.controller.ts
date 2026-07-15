import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { dashboardService } from "./dashboard.service";
import type { DashboardSummaryQuery, HealthScoreHistoryQuery } from "./dashboard.schemas";

export const dashboardController = {
  async summary(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const { month, year } = req.query as unknown as DashboardSummaryQuery;
    const summary = await dashboardService.summary(req.user.id, month, year);
    res.status(200).json({ summary });
  },

  async healthScoreHistory(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const { months } = req.query as unknown as HealthScoreHistoryQuery;
    const history = await dashboardService.healthScoreHistory(req.user.id, months);
    res.status(200).json({ history });
  },
};
