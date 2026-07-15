export interface ParsedSmsTransaction {
  bankName: string;
  direction: "DEBIT" | "CREDIT";
  amount: number; // kobo
  currency: string;
  balanceAfter: number | null; // kobo
  merchant: string | null;
  reference: string | null;
  occurredAt: Date;
  raw: Record<string, string>;
}

export class SmsParseError extends Error {}

export interface BankSmsParser {
  bankName: string;
  /** Cheap pre-check: does this sender ID / body pattern belong to this bank? */
  canParse(sms: { rawText: string; sender?: string }): boolean;
  /** Attempt full parse; throws SmsParseError if the pattern doesn't hold. */
  parse(sms: { rawText: string; sender?: string; receivedAt: Date }): ParsedSmsTransaction;
}
