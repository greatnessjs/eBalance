import { z } from "zod";

export const dashboardSummaryQuerySchema = z.object({
  month: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
});

export const healthScoreHistoryQuerySchema = z.object({
  months: z.coerce.number().int().min(1).max(24).default(6),
});

export type DashboardSummaryQuery = z.infer<typeof dashboardSummaryQuerySchema>;
export type HealthScoreHistoryQuery = z.infer<typeof healthScoreHistoryQuerySchema>;
