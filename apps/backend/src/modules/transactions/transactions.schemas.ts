import { z } from "zod";

export const createTransactionSchema = z.object({
  categoryId: z.string().cuid().nullable().optional(),
  type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]),
  amount: z.number().int().positive(),
  currency: z.string().length(3).default("NGN"),
  description: z.string().max(280).optional(),
  merchant: z.string().max(120).optional(),
  notes: z.string().max(1000).optional(),
  tags: z.array(z.string().max(30)).max(10).default([]),
  sourceAccount: z.enum(["CASH", "BANK", "WALLET"]),
  bankName: z.string().max(60).optional(),
  occurredAt: z.coerce.date(),
});

export const updateTransactionSchema = createTransactionSchema.partial();

export const listTransactionsQuerySchema = z.object({
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
  categoryId: z.string().cuid().optional(),
  type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]).optional(),
  sourceAccount: z.enum(["CASH", "BANK", "WALLET"]).optional(),
  search: z.string().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
export type ListTransactionsQuery = z.infer<typeof listTransactionsQuerySchema>;
