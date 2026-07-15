import type { SmsFixture } from "./types";

export const sterlingFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "SterlingBank",
    rawText:
      "Sterling Bank: A debit of NGN5,000.00 occurred on ...1234 on 08-07-2026 12:30. Remark: SPOTIFY. Ref:STB0098765. Balance:NGN45,230.00",
    expected: { bankName: "Sterling Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "STB0098765" },
  },
  {
    label: "standard credit alert",
    sender: "SterlingBank",
    rawText:
      "Sterling Bank: A credit of NGN20,000.00 occurred on ...1234 on 08-07-2026 12:30. Remark: SALARY. Ref:STB0098766. Balance:NGN65,230.00",
    expected: { bankName: "Sterling Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "STB0098766" },
  },
  {
    label: "malformed alert missing remark is rejected",
    sender: "SterlingBank",
    rawText: "Sterling Bank: A debit of NGN5,000.00 occurred on ...1234 on 08-07-2026 12:30. Ref:STB0098765. Balance:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "SterlingBank",
    rawText: "Sterling Bank: Your balance is NGN45,230.00",
    expected: "REJECT",
  },
];
