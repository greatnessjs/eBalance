import { ApiError } from "../../lib/apiError";
import { budgetNotificationService } from "../budgets/budgetNotification.service";
import { transactionsRepository } from "./transactions.repository";
import type { CreateTransactionInput, ListTransactionsQuery, UpdateTransactionInput } from "./transactions.schemas";

async function checkBudgetThresholds(userId: string, occurredAt: Date, categoryId: string | null | undefined) {
  if (!categoryId) return;
  await budgetNotificationService.checkThresholdsForCategory({
    userId,
    categoryId,
    month: occurredAt.getUTCMonth() + 1,
    year: occurredAt.getUTCFullYear(),
  });
}

export const transactionsService = {
  async list(userId: string, query: ListTransactionsQuery) {
    const { items, total } = await transactionsRepository.list(userId, query);
    return {
      items,
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit) || 1,
    };
  },

  async get(userId: string, id: string) {
    const transaction = await transactionsRepository.findById(userId, id);
    if (!transaction) {
      throw ApiError.notFound("Transaction not found");
    }
    return transaction;
  },

  async create(userId: string, input: CreateTransactionInput) {
    const transaction = await transactionsRepository.create(userId, input);
    if (transaction.type === "EXPENSE") {
      await checkBudgetThresholds(userId, transaction.occurredAt, transaction.categoryId);
    }
    return transaction;
  },

  async update(userId: string, id: string, input: UpdateTransactionInput) {
    await this.get(userId, id);
    const transaction = await transactionsRepository.update(id, input);
    if (transaction.type === "EXPENSE") {
      await checkBudgetThresholds(userId, transaction.occurredAt, transaction.categoryId);
    }
    return transaction;
  },

  async remove(userId: string, id: string) {
    await this.get(userId, id);
    await transactionsRepository.softDelete(id);
  },
};
