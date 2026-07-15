import { currentMonthYear, monthRange } from "../../lib/dateRange";
import { prisma } from "../../config/prisma";
import { transactionsRepository } from "../transactions/transactions.repository";
import { budgetsService } from "../budgets/budgets.service";
import { dashboardRepository } from "./dashboard.repository";
import {
  calculateBudgetAdherenceScore,
  calculateFinancialHealthScore,
} from "./financialHealth.service";

export const dashboardService = {
  async summary(userId: string, month?: number, year?: number) {
    const period = month && year ? { month, year } : currentMonthYear();
    const { from, to } = monthRange(period.year, period.month);

    const [incomeResult, expenseResult, budgetProgressList] = await Promise.all([
      transactionsRepository.sumByTypeInRange(userId, "INCOME", from, to),
      transactionsRepository.sumByTypeInRange(userId, "EXPENSE", from, to),
      budgetsService.list(userId, period.month, period.year),
    ]);

    const totalIncome = incomeResult._sum.amount ?? 0;
    const totalExpense = expenseResult._sum.amount ?? 0;
    const netCashFlow = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? netCashFlow / totalIncome : 0;
    const moneySaved = Math.max(netCashFlow, 0);

    const budgetRemaining = budgetProgressList.reduce((sum, b) => sum + b.remaining, 0);
    const budgetAdherenceScore = calculateBudgetAdherenceScore(
      budgetProgressList
        .map((b) => b.percentUsed)
        .filter((p) => Number.isFinite(p))
    );

    const financialHealthScore = calculateFinancialHealthScore({ savingsRate, budgetAdherenceScore });

    await dashboardRepository.upsertSnapshot({
      userId,
      month: period.month,
      year: period.year,
      totalIncome,
      totalExpense,
      savingsRate,
      budgetAdherenceScore,
      netCashFlow,
      healthScore: financialHealthScore,
    });

    return {
      month: period.month,
      year: period.year,
      totalIncome,
      totalExpense,
      moneySaved,
      budgetRemaining,
      savingsRate,
      netCashFlow,
      financialHealthScore,
    };
  },

  async healthScoreHistory(userId: string, months: number) {
    const snapshots = await dashboardRepository.history(userId, months);
    return snapshots.map((s) => ({
      month: s.periodMonth,
      year: s.periodYear,
      healthScore: s.healthScore,
      savingsRate: s.savingsRate,
      budgetAdherenceScore: s.budgetAdherenceScore,
    }));
  },

  async categoryBreakdown(userId: string, month?: number, year?: number) {
    const period = month && year ? { month, year } : currentMonthYear();
    const { from, to } = monthRange(period.year, period.month);
    const groups = await transactionsRepository.groupByCategoryInRange(userId, from, to);
    const total = groups.reduce((sum, g) => sum + (g._sum.amount ?? 0), 0);

    const categoryIds = groups.map((g) => g.categoryId).filter((id): id is string => Boolean(id));
    const categories = await prisma.category.findMany({ where: { id: { in: categoryIds } } });
    const categoryById = new Map(categories.map((c) => [c.id, c]));

    return groups.map((g) => {
      const category = g.categoryId ? categoryById.get(g.categoryId) : undefined;
      const amount = g._sum.amount ?? 0;
      return {
        categoryId: g.categoryId ?? "uncategorized",
        categoryName: category?.name ?? "Uncategorized",
        color: category?.color ?? null,
        total: amount,
        percentOfTotal: total > 0 ? (amount / total) * 100 : 0,
      };
    });
  },

  async spendingTrend(userId: string, months: number) {
    const now = new Date();
    const points = [];
    for (let i = months - 1; i >= 0; i -= 1) {
      const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
      const month = date.getUTCMonth() + 1;
      const year = date.getUTCFullYear();
      const { from, to } = monthRange(year, month);
      // eslint-disable-next-line no-await-in-loop
      const [incomeResult, expenseResult] = await Promise.all([
        transactionsRepository.sumByTypeInRange(userId, "INCOME", from, to),
        transactionsRepository.sumByTypeInRange(userId, "EXPENSE", from, to),
      ]);
      const income = incomeResult._sum.amount ?? 0;
      const expense = expenseResult._sum.amount ?? 0;
      points.push({
        label: `${year}-${String(month).padStart(2, "0")}`,
        income,
        expense,
        netCashFlow: income - expense,
      });
    }
    return points;
  },
};
