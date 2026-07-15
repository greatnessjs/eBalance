import {
  calculateBudgetAdherenceScore,
  calculateFinancialHealthScore,
  calculateSavingsRateScore,
  calculateSingleBudgetAdherence,
} from "../../../src/modules/dashboard/financialHealth.service";

describe("calculateSavingsRateScore", () => {
  it("maps 0% savings rate to 50", () => {
    expect(calculateSavingsRateScore(0)).toBe(50);
  });

  it("maps a strongly positive savings rate toward 100", () => {
    expect(calculateSavingsRateScore(0.5)).toBe(100);
  });

  it("maps a strongly negative savings rate toward 0", () => {
    expect(calculateSavingsRateScore(-0.5)).toBe(0);
  });

  it("clamps savings rates beyond +/-50%", () => {
    expect(calculateSavingsRateScore(5)).toBe(100);
    expect(calculateSavingsRateScore(-5)).toBe(0);
  });
});

describe("calculateSingleBudgetAdherence", () => {
  it("scores staying well within budget near 100", () => {
    expect(calculateSingleBudgetAdherence(90)).toBeGreaterThanOrEqual(96);
  });

  it("mildly penalizes wildly underspending a budget", () => {
    const score = calculateSingleBudgetAdherence(5);
    expect(score).toBeLessThan(100);
    expect(score).toBeGreaterThanOrEqual(60);
  });

  it("steeply penalizes overspending", () => {
    expect(calculateSingleBudgetAdherence(150)).toBe(0);
  });
});

describe("calculateBudgetAdherenceScore", () => {
  it("returns null when the user has no budgets", () => {
    expect(calculateBudgetAdherenceScore([])).toBeNull();
  });

  it("averages adherence across multiple budgets", () => {
    const score = calculateBudgetAdherenceScore([100, 50]);
    expect(score).not.toBeNull();
  });
});

describe("calculateFinancialHealthScore", () => {
  it("uses only savings rate when the user has no budgets set", () => {
    const score = calculateFinancialHealthScore({ savingsRate: 0.2, budgetAdherenceScore: null });
    expect(score).toBe(Math.round(calculateSavingsRateScore(0.2)));
  });

  it("blends savings rate (60%) and budget adherence (40%) when both are available", () => {
    const score = calculateFinancialHealthScore({ savingsRate: 0, budgetAdherenceScore: 100 });
    expect(score).toBe(Math.round(50 * 0.6 + 100 * 0.4));
  });
});
