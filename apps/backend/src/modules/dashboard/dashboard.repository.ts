import { prisma } from "../../config/prisma";

export const dashboardRepository = {
  upsertSnapshot(params: {
    userId: string;
    month: number;
    year: number;
    totalIncome: number;
    totalExpense: number;
    savingsRate: number;
    budgetAdherenceScore: number | null;
    netCashFlow: number;
    healthScore: number;
  }) {
    const { userId, month, year, ...rest } = params;
    return prisma.financialHealthScoreSnapshot.upsert({
      where: { userId_periodYear_periodMonth: { userId, periodYear: year, periodMonth: month } },
      update: { ...rest },
      create: { userId, periodMonth: month, periodYear: year, ...rest },
    });
  },

  history(userId: string, months: number) {
    return prisma.financialHealthScoreSnapshot.findMany({
      where: { userId },
      orderBy: [{ periodYear: "desc" }, { periodMonth: "desc" }],
      take: months,
    });
  },
};
