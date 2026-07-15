import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { dashboardService } from "../dashboard/dashboard.service";
import type { CategoryBreakdownQuery, SpendingTrendQuery } from "./analytics.schemas";

export const analyticsController = {
  async categoryBreakdown(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const { month, year } = req.query as unknown as CategoryBreakdownQuery;
    const breakdown = await dashboardService.categoryBreakdown(req.user.id, month, year);
    res.status(200).json({ breakdown });
  },

  async spendingTrend(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const { range } = req.query as unknown as SpendingTrendQuery;
    const months = Number(range.replace("m", ""));
    const trend = await dashboardService.spendingTrend(req.user.id, months);
    res.status(200).json({ trend });
  },
};
