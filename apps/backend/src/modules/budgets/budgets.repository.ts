import type { BudgetThreshold } from "@prisma/client";
import { prisma } from "../../config/prisma";

export const budgetsRepository = {
  listForPeriod(userId: string, month: number, year: number) {
    return prisma.budget.findMany({
      where: { userId, periodMonth: month, periodYear: year },
      include: { category: true },
    });
  },

  findById(id: string) {
    return prisma.budget.findUnique({ where: { id }, include: { category: true } });
  },

  findForUserCategoryPeriod(userId: string, categoryId: string, month: number, year: number) {
    return prisma.budget.findUnique({
      where: {
        userId_categoryId_period_periodMonth_periodYear: {
          userId,
          categoryId,
          period: "MONTHLY",
          periodMonth: month,
          periodYear: year,
        },
      },
      include: { category: true },
    });
  },

  upsert(userId: string, categoryId: string, amount: number, month: number, year: number) {
    return prisma.budget.upsert({
      where: {
        userId_categoryId_period_periodMonth_periodYear: {
          userId,
          categoryId,
          period: "MONTHLY",
          periodMonth: month,
          periodYear: year,
        },
      },
      update: { amount },
      create: { userId, categoryId, amount, period: "MONTHLY", periodMonth: month, periodYear: year },
      include: { category: true },
    });
  },

  remove(id: string) {
    return prisma.budget.delete({ where: { id } });
  },

  listNotifications(budgetId: string) {
    return prisma.budgetNotification.findMany({
      where: { budgetId },
      orderBy: { triggeredAt: "desc" },
    });
  },

  findNotification(budgetId: string, threshold: BudgetThreshold) {
    return prisma.budgetNotification.findUnique({
      where: { budgetId_threshold: { budgetId, threshold } },
    });
  },

  createNotification(params: {
    userId: string;
    budgetId: string;
    threshold: BudgetThreshold;
    spentAmount: number;
  }) {
    return prisma.budgetNotification.create({
      data: {
        userId: params.userId,
        budgetId: params.budgetId,
        threshold: params.threshold,
        spentAmount: params.spentAmount,
      },
    });
  },
};
