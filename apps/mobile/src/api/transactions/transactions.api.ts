import type {
  AccountSource,
  CreateTransactionInput,
  IngestSmsInput,
  IngestSmsResult,
  PaginatedResult,
  Transaction,
  TransactionListFilters,
  TransactionType,
  UpdateTransactionInput,
} from '@ebalance/shared';
import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const transactionsApi = {
  async list(filters: TransactionListFilters): Promise<PaginatedResult<Transaction>> {
    const { data } = await apiClient.get(endpoints.transactions, { params: filters });
    return data;
  },

  async get(id: string): Promise<Transaction> {
    const { data } = await apiClient.get(endpoints.transaction(id));
    return data.transaction;
  },

  async create(input: CreateTransactionInput): Promise<Transaction> {
    const { data } = await apiClient.post(endpoints.transactions, input);
    return data.transaction;
  },

  async update(id: string, input: UpdateTransactionInput): Promise<Transaction> {
    const { data } = await apiClient.patch(endpoints.transaction(id), input);
    return data.transaction;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(endpoints.transaction(id));
  },

  async ingestSms(input: IngestSmsInput): Promise<IngestSmsResult> {
    const { data } = await apiClient.post(endpoints.smsIngest, input);
    return data;
  },

  async convertRawSms(
    rawSmsId: string,
    input: {
      categoryId?: string | null;
      type: TransactionType;
      amount: number;
      merchant?: string;
      sourceAccount: AccountSource;
      bankName?: string;
      occurredAt: string;
    }
  ): Promise<Transaction> {
    const { data } = await apiClient.post(endpoints.smsConvert(rawSmsId), input);
    return data.transaction;
  },
};
