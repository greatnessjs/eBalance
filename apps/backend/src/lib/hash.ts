import { createHash } from "crypto";

export function sha256(input: string): string {
  return createHash("sha256").update(input).digest("hex");
}

/**
 * Dedup key for an imported bank SMS. Prefers the bank reference when present;
 * falls back to balance + minute-truncated timestamp when a bank omits the
 * reference on certain alert types (two genuinely distinct transactions are
 * extremely unlikely to share amount+resulting balance+same-minute timestamp).
 */
export function computeSmsDedupHash(params: {
  bankName: string;
  amount: number;
  reference: string | null;
  occurredAt: Date;
  balanceAfter: number | null;
}): string {
  const { bankName, amount, reference, occurredAt, balanceAfter } = params;
  if (reference) {
    const dateKey = occurredAt.toISOString().slice(0, 10);
    return sha256(`${bankName}|${reference}|${amount}|${dateKey}`);
  }
  const minuteKey = occurredAt.toISOString().slice(0, 16);
  return sha256(`${bankName}|NOREF|${amount}|${balanceAfter ?? "NOBAL"}|${minuteKey}`);
}
