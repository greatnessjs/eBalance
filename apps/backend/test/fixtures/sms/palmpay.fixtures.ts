import type { SmsFixture } from "./types";

export const palmpayFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "PalmPay",
    rawText:
      "PalmPay: Payment of NGN5,000 to CHICKEN REPUBLIC successful on 08-07-2026. Ref No: PP12345678. Available balance: NGN45,230.00",
    expected: { bankName: "PalmPay", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "PP12345678" },
  },
  {
    label: "standard credit alert",
    sender: "PalmPay",
    rawText:
      "PalmPay: Receipt of NGN20,000 from JOHN DOE successful on 08-07-2026. Ref No: PP99887766. Available balance: NGN65,230.00",
    expected: { bankName: "PalmPay", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "PP99887766" },
  },
  {
    label: "malformed alert missing ref no is rejected",
    sender: "PalmPay",
    rawText: "PalmPay: Payment of NGN5,000 to CHICKEN REPUBLIC successful on 08-07-2026. Available balance: NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "PalmPay",
    rawText: "PalmPay: Your current balance is NGN45,230.00",
    expected: "REJECT",
  },
];
