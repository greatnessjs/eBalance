import { parseSms } from "../../../src/modules/sms/parsers/parserRegistry";

describe("parserRegistry", () => {
  it("selects the correct parser by sender", () => {
    const result = parseSms({
      rawText: "GTWorld Debit Alert!\nAcct:...1234\nAmt:NGN 5,000.00\nDesc:POS\nDate:08-JUL-2026\nRef:000123\nBal:NGN 45,230.00",
      sender: "GTBank",
      receivedAt: new Date("2026-07-08T12:00:00Z"),
    });
    expect(result?.bankName).toBe("GTBank");
  });

  it("falls back to body-signature matching when sender is missing (iOS paste flow)", () => {
    const result = parseSms({
      rawText:
        "Access Bank Plc: You have a debit of NGN5,000.00 on your account ...1234 to POS TRANSACTION on 08/07/2026. Ref: ACC0011223. Bal: NGN45,230.00",
      receivedAt: new Date("2026-07-08T12:00:00Z"),
    });
    expect(result?.bankName).toBe("Access Bank");
  });

  it("returns null when no parser recognizes the message", () => {
    const result = parseSms({
      rawText: "Hey, are we still meeting for lunch tomorrow?",
      sender: "+2348012345678",
      receivedAt: new Date("2026-07-08T12:00:00Z"),
    });
    expect(result).toBeNull();
  });

  it("does not misfire on one bank's sender with another bank's message shape", () => {
    const result = parseSms({
      rawText: "Hello from your bank",
      sender: "GTBank",
      receivedAt: new Date("2026-07-08T12:00:00Z"),
    });
    expect(result).toBeNull();
  });
});
