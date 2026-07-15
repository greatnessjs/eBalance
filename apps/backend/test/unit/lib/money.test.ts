import { formatMoney } from "../../../src/lib/money";

describe("formatMoney", () => {
  it("formats kobo as naira with two decimal places", () => {
    expect(formatMoney(500000)).toBe("₦5,000.00");
  });

  it("formats a sub-naira amount", () => {
    expect(formatMoney(50)).toBe("₦0.50");
  });

  it("formats zero", () => {
    expect(formatMoney(0)).toBe("₦0.00");
  });

  it("supports a different currency code", () => {
    expect(formatMoney(150000, "USD")).toBe("US$1,500.00");
  });
});
