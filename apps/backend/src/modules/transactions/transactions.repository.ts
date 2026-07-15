import { Prisma } from "@prisma/client";
import { prisma } from "../../config/prisma";
import type { CreateTransactionInput, ListTransactionsQuery, UpdateTransactionInput } from "./transactions.schemas";

function buildWhere(userId: string, filters: Partial<ListTransactionsQuery>): Prisma.TransactionWhereInput {
  return {
    userId,
    isDeleted: false,
    ...(filters.categoryId ? { categoryId: filters.categoryId } : {}),
    ...(filters.type ? { type: filters.type } : {}),
    ...(filters.sourceAccount ? { sourceAccount: filters.sourceAccount } : {}),
    ...(filters.from || filters.to
      ? {
          occurredAt: {
            ...(filters.from ? { gte: filters.from } : {}),
            ...(filters.to ? { lt: filters.to } : {}),
          },
        }
      : {}),
    ...(filters.search
      ? {
          OR: [
            { description: { contains: filters.search, mode: "insensitive" } },
            { merchant: { contains: filters.search, mode: "insensitive" } },
          ],
        }
      : {}),
  };
}

export const transactionsRepository = {
  async list(userId: string, filters: ListTransactionsQuery) {
    const where = buildWhere(userId, filters);
    const [items, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        orderBy: { occurredAt: "desc" },
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
        include: { category: true },
      }),
      prisma.transaction.count({ where }),
    ]);
    return { items, total };
  },

  findById(userId: string, id: string) {
    return prisma.transaction.findFirst({
      where: { id, userId, isDeleted: false },
      include: { category: true },
    });
  },

  create(userId: string, input: CreateTransactionInput) {
    return prisma.transaction.create({
      data: { ...input, userId, origin: "MANUAL" },
      include: { category: true },
    });
  },

  update(id: string, input: UpdateTransactionInput) {
    return prisma.transaction.update({ where: { id }, data: input, include: { category: true } });
  },

  softDelete(id: string) {
    return prisma.transaction.update({ where: { id }, data: { isDeleted: true } });
  },

  sumByTypeInRange(userId: string, type: "INCOME" | "EXPENSE", from: Date, to: Date) {
    return prisma.transaction.aggregate({
      where: { userId, type, isDeleted: false, occurredAt: { gte: from, lt: to } },
      _sum: { amount: true },
    });
  },

  sumByCategoryInRange(userId: string, categoryId: string, from: Date, to: Date) {
    return prisma.transaction.aggregate({
      where: { userId, categoryId, type: "EXPENSE", isDeleted: false, occurredAt: { gte: from, lt: to } },
      _sum: { amount: true },
    });
  },

  countSince(userId: string, type: "INCOME" | "EXPENSE", since: Date) {
    return prisma.transaction.count({
      where: { userId, type, isDeleted: false, occurredAt: { gte: since } },
    });
  },

  groupByCategoryInRange(userId: string, from: Date, to: Date) {
    return prisma.transaction.groupBy({
      by: ["categoryId"],
      where: { userId, type: "EXPENSE", isDeleted: false, occurredAt: { gte: from, lt: to } },
      _sum: { amount: true },
    });
  },
};
