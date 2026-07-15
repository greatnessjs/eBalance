import { z } from "zod";

export const upsertBudgetBodySchema = z.object({
  amount: z.number().int().positive(),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2000).max(2100),
});

export const listBudgetsQuerySchema = z.object({
  month: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(2000).max(2100).optional(),
});

export type UpsertBudgetBodyInput = z.infer<typeof upsertBudgetBodySchema>;
export type ListBudgetsQuery = z.infer<typeof listBudgetsQuerySchema>;
