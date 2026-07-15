import { z } from "zod";

export const categoryBreakdownQuerySchema = z.object({
  month: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
});

export const spendingTrendQuerySchema = z.object({
  range: z
    .string()
    .regex(/^\d+m$/, "range must look like '6m'")
    .default("6m"),
});

export type CategoryBreakdownQuery = z.infer<typeof categoryBreakdownQuerySchema>;
export type SpendingTrendQuery = z.infer<typeof spendingTrendQuerySchema>;
