import type { Category } from "./category";

export type TransactionType = "INCOME" | "EXPENSE" | "TRANSFER";
export type AccountSource = "CASH" | "BANK" | "WALLET";
export type TransactionOrigin = "MANUAL" | "SMS_IMPORT" | "AI_SUGGESTED";

/**
 * Money is always represented in minor units (kobo for NGN) as an integer,
 * both on the wire and in the database — never a float.
 */
export interface Transaction {
  id: string;
  userId: string;
  categoryId: string | null;
  /** Present on every API response — the backend always includes the
   * related category (see transactions.repository.ts `include: { category: true }`). */
  category?: Category;
  type: TransactionType;
  amount: number;
  currency: string;
  description: string | null;
  merchant: string | null;
  notes: string | null;
  tags: string[];
  sourceAccount: AccountSource;
  bankName: string | null;
  occurredAt: string;
  createdAt: string;
  updatedAt: string;
  origin: TransactionOrigin;
  rawSmsId: string | null;
}

export interface CreateTransactionInput {
  categoryId?: string | null;
  type: TransactionType;
  amount: number;
  currency?: string;
  description?: string;
  merchant?: string;
  notes?: string;
  tags?: string[];
  sourceAccount: AccountSource;
  bankName?: string;
  occurredAt: string;
}

export type UpdateTransactionInput = Partial<CreateTransactionInput>;

export interface TransactionListFilters {
  from?: string;
  to?: string;
  categoryId?: string;
  type?: TransactionType;
  sourceAccount?: AccountSource;
  search?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
