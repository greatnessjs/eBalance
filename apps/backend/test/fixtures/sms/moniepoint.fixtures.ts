import type { SmsFixture } from "./types";

export const moniepointFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "Moniepoint",
    rawText:
      "Moniepoint MFB: Debit Transaction of NGN5,000.00 on your account ...1234 to JUMIA NG on 08-Jul-2026 12:30PM. Ref:MON1234567. Balance:NGN45,230.00",
    expected: { bankName: "Moniepoint", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "MON1234567" },
  },
  {
    label: "standard credit alert",
    sender: "Moniepoint",
    rawText:
      "Moniepoint MFB: Credit Transaction of NGN20,000.00 on your account ...1234 from JOHN DOE on 08-Jul-2026 12:30PM. Ref:MON7654321. Balance:NGN65,230.00",
    expected: { bankName: "Moniepoint", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "MON7654321" },
  },
  {
    label: "malformed alert missing reference is rejected",
    sender: "Moniepoint",
    rawText: "Moniepoint MFB: Debit Transaction of NGN5,000.00 on your account ...1234 to JUMIA NG on 08-Jul-2026 12:30PM. Balance:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "Moniepoint",
    rawText: "Moniepoint MFB: Your balance enquiry shows NGN45,230.00",
    expected: "REJECT",
  },
];
