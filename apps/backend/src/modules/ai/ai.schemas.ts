import { z } from "zod";

export const categorizeSchema = z.object({
  description: z.string().max(280).optional(),
  merchant: z.string().max(120).optional(),
  amount: z.number().int().positive().optional(),
  type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]).optional(),
});

export const categorizeFeedbackSchema = z.object({
  transactionId: z.string().cuid(),
  suggestedCategoryId: z.string().cuid().nullable().optional(),
  correctedCategoryId: z.string().cuid(),
  aiConfidence: z.number().min(0).max(1).optional(),
  aiProvider: z.string().optional(),
});

export type CategorizeInput = z.infer<typeof categorizeSchema>;
export type CategorizeFeedbackInput = z.infer<typeof categorizeFeedbackSchema>;
