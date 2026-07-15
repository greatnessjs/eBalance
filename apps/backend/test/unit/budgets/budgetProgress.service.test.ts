import { calculateBudgetProgress } from "../../../src/modules/budgets/budgetProgress.service";

describe("calculateBudgetProgress", () => {
  it("marks under-75% spend as ok", () => {
    const result = calculateBudgetProgress(4000, 10000);
    expect(result.percentUsed).toBe(40);
    expect(result.remaining).toBe(6000);
    expect(result.status).toBe("ok");
  });

  it("marks 75-100% spend as warning", () => {
    const result = calculateBudgetProgress(8000, 10000);
    expect(result.percentUsed).toBe(80);
    expect(result.status).toBe("warning");
  });

  it("marks over-100% spend as exceeded", () => {
    const result = calculateBudgetProgress(12000, 10000);
    expect(result.percentUsed).toBe(120);
    expect(result.remaining).toBe(-2000);
    expect(result.status).toBe("exceeded");
  });

  it("treats exactly-at-limit as warning, not exceeded", () => {
    const result = calculateBudgetProgress(10000, 10000);
    expect(result.percentUsed).toBe(100);
    expect(result.status).toBe("warning");
  });

  it("handles a zero-limit budget with no spend as ok", () => {
    const result = calculateBudgetProgress(0, 0);
    expect(result.percentUsed).toBe(0);
    expect(result.status).toBe("ok");
  });

  it("treats any spend against a zero-limit budget as exceeded", () => {
    const result = calculateBudgetProgress(500, 0);
    expect(result.percentUsed).toBe(Infinity);
    expect(result.status).toBe("exceeded");
  });
});
