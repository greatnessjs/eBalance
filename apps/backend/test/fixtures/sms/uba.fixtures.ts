import type { SmsFixture } from "./types";

export const ubaFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "UBA",
    rawText:
      "UBA Plc: NGN5,000.00 debited from A/C ...1234 on 08-Jul-2026 for POS PURCHASE UBER. Ref:UBA0099887. Bal:NGN45,230.00",
    expected: { bankName: "UBA", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "UBA0099887" },
  },
  {
    label: "standard credit alert",
    sender: "UBA",
    rawText:
      "UBA Plc: NGN20,000.00 credited to A/C ...1234 on 08-Jul-2026 for TRANSFER. Ref:UBA0099888. Bal:NGN65,230.00",
    expected: { bankName: "UBA", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "UBA0099888" },
  },
  {
    label: "malformed alert missing narration is rejected",
    sender: "UBA",
    rawText: "UBA Plc: NGN5,000.00 debited from A/C ...1234 on 08-Jul-2026. Ref:UBA0099887. Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "UBA",
    rawText: "UBA Plc: Your account balance is NGN45,230.00 as at 08-Jul-2026",
    expected: "REJECT",
  },
];
