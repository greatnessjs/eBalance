export interface BudgetProgressResult {
  spent: number;
  remaining: number;
  percentUsed: number;
  status: "ok" | "warning" | "exceeded";
}

/**
 * Pure function so it's cheap to unit test every boundary (zero limit,
 * spent > limit, exactly-at-limit, negative inputs guarded against by callers).
 */
export function calculateBudgetProgress(spent: number, limit: number): BudgetProgressResult {
  const remaining = limit - spent;
  const percentUsed = limit > 0 ? (spent / limit) * 100 : spent > 0 ? Infinity : 0;

  let status: BudgetProgressResult["status"] = "ok";
  if (percentUsed > 100) status = "exceeded";
  else if (percentUsed >= 75) status = "warning";

  return { spent, remaining, percentUsed, status };
}
