export type SmsDirection = "DEBIT" | "CREDIT";
export type SmsParseStatus = "PENDING" | "PARSED" | "UNRECOGNIZED" | "FAILED";

/**
 * Shape produced by a bank parser on the backend, and also the shape
 * the mobile Android native module aims to approximate before it ever
 * gets to the backend (sender + rawText is really all the client needs
 * to send — parsing itself always happens server-side so bank format
 * changes only require a backend deploy, not an app release).
 */
export interface SmsParseResult {
  bankName: string;
  direction: SmsDirection;
  amount: number;
  currency: string;
  balanceAfter: number | null;
  merchant: string | null;
  reference: string | null;
  occurredAt: string;
}

export interface IngestSmsInput {
  rawText: string;
  sender?: string;
  receivedAt: string;
}

export interface IngestSmsResult {
  rawSmsId: string;
  parseStatus: SmsParseStatus;
  transaction: import("./transaction").Transaction | null;
  parsed: SmsParseResult | null;
}

export interface RawSmsSummary {
  id: string;
  rawText: string;
  sender: string | null;
  receivedAt: string;
  detectedBank: string | null;
  parseStatus: SmsParseStatus;
  errorMessage: string | null;
  createdAt: string;
}
