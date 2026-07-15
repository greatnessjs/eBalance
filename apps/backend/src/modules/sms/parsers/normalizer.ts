import type { Prisma } from "@prisma/client";
import type { ParsedSmsTransaction } from "./bankParser.interface";

export function normalizeParsedSms(
  parsed: ParsedSmsTransaction,
  userId: string,
  rawSmsId: string
): Prisma.TransactionUncheckedCreateInput {
  return {
    userId,
    type: parsed.direction === "DEBIT" ? "EXPENSE" : "INCOME",
    amount: parsed.amount,
    currency: parsed.currency,
    merchant: parsed.merchant ?? undefined,
    sourceAccount: "BANK",
    bankName: parsed.bankName,
    occurredAt: parsed.occurredAt,
    origin: "SMS_IMPORT",
    rawSmsId,
    categoryId: null,
  };
}
