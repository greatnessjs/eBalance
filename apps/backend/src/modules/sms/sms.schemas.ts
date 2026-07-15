import { z } from "zod";

export const ingestSmsSchema = z.object({
  rawText: z.string().min(1).max(2000),
  sender: z.string().max(60).optional(),
  receivedAt: z.coerce.date(),
});

export const ingestSmsBatchSchema = z.object({
  messages: z.array(ingestSmsSchema).min(1).max(200),
});

export const convertRawSmsSchema = z.object({
  categoryId: z.string().cuid().nullable().optional(),
  type: z.enum(["INCOME", "EXPENSE", "TRANSFER"]),
  amount: z.number().int().positive(),
  currency: z.string().length(3).default("NGN"),
  merchant: z.string().max(120).optional(),
  notes: z.string().max(1000).optional(),
  sourceAccount: z.enum(["CASH", "BANK", "WALLET"]).default("BANK"),
  bankName: z.string().max(60).optional(),
  occurredAt: z.coerce.date(),
});

export type IngestSmsInput = z.infer<typeof ingestSmsSchema>;
export type IngestSmsBatchInput = z.infer<typeof ingestSmsBatchSchema>;
export type ConvertRawSmsInput = z.infer<typeof convertRawSmsSchema>;
