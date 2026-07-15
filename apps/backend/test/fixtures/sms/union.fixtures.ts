import type { SmsFixture } from "./types";

export const unionFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "UnionBank",
    rawText:
      "Union Bank: NGN5,000.00 debited from A/C ...1234 on 08-07-2026 for RENT PAYMENT. Ref:UBN0099887 Avail Bal:NGN45,230.00",
    expected: { bankName: "Union Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "UBN0099887" },
  },
  {
    label: "standard credit alert",
    sender: "UnionBank",
    rawText:
      "Union Bank: NGN20,000.00 credited to A/C ...1234 on 08-07-2026 for SALARY. Ref:UBN0099888 Avail Bal:NGN65,230.00",
    expected: { bankName: "Union Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "UBN0099888" },
  },
  {
    label: "malformed alert missing narration is rejected",
    sender: "UnionBank",
    rawText: "Union Bank: NGN5,000.00 debited from A/C ...1234 on 08-07-2026. Ref:UBN0099887 Avail Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "UnionBank",
    rawText: "Union Bank: Your balance is NGN45,230.00",
    expected: "REJECT",
  },
];
