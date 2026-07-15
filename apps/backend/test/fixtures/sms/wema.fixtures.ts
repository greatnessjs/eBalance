import type { SmsFixture } from "./types";

export const wemaFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "WemaBank",
    rawText:
      "Wema Bank: NGN5,000.00 was debited from your ALAT account ...1234 on 08/07/2026 for NETFLIX SUBSCRIPTION. Ref:WEM0012345. Bal:NGN45,230.00",
    expected: { bankName: "Wema Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "WEM0012345" },
  },
  {
    label: "standard credit alert",
    sender: "WemaBank",
    rawText:
      "Wema Bank: NGN20,000.00 was credited to your account ...1234 on 08/07/2026 for TRANSFER. Ref:WEM0012346. Bal:NGN65,230.00",
    expected: { bankName: "Wema Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "WEM0012346" },
  },
  {
    label: "malformed alert missing narration is rejected",
    sender: "WemaBank",
    rawText: "Wema Bank: NGN5,000.00 was debited from your ALAT account ...1234 on 08/07/2026. Ref:WEM0012345. Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "WemaBank",
    rawText: "Wema Bank: Your ALAT balance is NGN45,230.00",
    expected: "REJECT",
  },
];
