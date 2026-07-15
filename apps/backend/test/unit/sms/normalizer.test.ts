import { normalizeParsedSms } from "../../../src/modules/sms/parsers/normalizer";
import type { ParsedSmsTransaction } from "../../../src/modules/sms/parsers/bankParser.interface";

function makeParsed(overrides: Partial<ParsedSmsTransaction> = {}): ParsedSmsTransaction {
  return {
    bankName: "GTBank",
    direction: "DEBIT",
    amount: 500000,
    currency: "NGN",
    balanceAfter: 4523000,
    merchant: "POS PURCHASE",
    reference: "000123",
    occurredAt: new Date("2026-07-08T00:00:00Z"),
    raw: {},
    ...overrides,
  };
}

describe("normalizeParsedSms", () => {
  it("maps DEBIT to EXPENSE and CREDIT to INCOME", () => {
    const debit = normalizeParsedSms(makeParsed({ direction: "DEBIT" }), "user-1", "raw-1");
    expect(debit.type).toBe("EXPENSE");

    const credit = normalizeParsedSms(makeParsed({ direction: "CREDIT" }), "user-1", "raw-1");
    expect(credit.type).toBe("INCOME");
  });

  it("carries amount, bank name, and links back to the raw SMS", () => {
    const result = normalizeParsedSms(makeParsed(), "user-1", "raw-1");
    expect(result.amount).toBe(500000);
    expect(result.bankName).toBe("GTBank");
    expect(result.rawSmsId).toBe("raw-1");
    expect(result.userId).toBe("user-1");
    expect(result.sourceAccount).toBe("BANK");
    expect(result.origin).toBe("SMS_IMPORT");
    expect(result.categoryId).toBeNull();
  });
});
