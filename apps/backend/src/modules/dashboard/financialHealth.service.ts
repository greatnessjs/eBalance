const SAVINGS_RATE_WEIGHT = 0.6;
const BUDGET_ADHERENCE_WEIGHT = 0.4;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Maps a signed savings rate (income-expense)/income, typically in
 * [-0.5, 0.5] for realistic households, onto a 0-100 score. 0% savings
 * rate lands at 50; the scale is linear so it stays easy to reason about.
 */
export function calculateSavingsRateScore(savingsRate: number): number {
  const clamped = clamp(savingsRate, -0.5, 0.5);
  return clamp(((clamped + 0.5) / 1.0) * 100, 0, 100);
}

/**
 * Per-budget adherence score. Staying within budget scores near 100;
 * wildly underspending (e.g. 5% used) is mildly penalized since it may
 * signal an unrealistic/stale budget rather than perfect discipline.
 * Overspending is penalized steeply (2x the overage percentage) since
 * staying within budget is the app's core behavioral goal.
 */
export function calculateSingleBudgetAdherence(percentUsed: number): number {
  if (percentUsed <= 100) {
    return clamp(100 - Math.max(0, 50 - percentUsed) * 0.4, 60, 100);
  }
  return clamp(100 - (percentUsed - 100) * 2, 0, 100);
}

export function calculateBudgetAdherenceScore(percentUsedList: number[]): number | null {
  if (percentUsedList.length === 0) return null;
  const scores = percentUsedList.map(calculateSingleBudgetAdherence);
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

/**
 * First-pass financial health score using only savings rate and budget
 * adherence. Debt ratio, emergency fund coverage, and income consistency
 * are explicitly deferred — no data collected for them yet. The formula
 * is additive so those can be added later as extra weighted terms without
 * restructuring this function.
 */
export function calculateFinancialHealthScore(params: {
  savingsRate: number;
  budgetAdherenceScore: number | null;
}): number {
  const savingsRateScore = calculateSavingsRateScore(params.savingsRate);
  if (params.budgetAdherenceScore === null) {
    return Math.round(savingsRateScore);
  }
  return Math.round(
    savingsRateScore * SAVINGS_RATE_WEIGHT + params.budgetAdherenceScore * BUDGET_ADHERENCE_WEIGHT
  );
}
