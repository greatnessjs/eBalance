import type { SmsFixture } from "./types";

export const fidelityFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "FidelityBank",
    rawText:
      "Fidelity Bank: Debit Alert! NGN5,000.00 removed from A/C ...1234 on 08-JUL-2026. Narration:ELECTRICITY BILL. Ref:FID0099887. Bal:NGN45,230.00",
    expected: { bankName: "Fidelity Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "FID0099887" },
  },
  {
    label: "standard credit alert",
    sender: "FidelityBank",
    rawText:
      "Fidelity Bank: Credit Alert! NGN20,000.00 added to A/C ...1234 on 08-JUL-2026. Narration:SALARY. Ref:FID0099888. Bal:NGN65,230.00",
    expected: { bankName: "Fidelity Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "FID0099888" },
  },
  {
    label: "malformed alert missing narration is rejected",
    sender: "FidelityBank",
    rawText: "Fidelity Bank: Debit Alert! NGN5,000.00 removed from A/C ...1234 on 08-JUL-2026. Ref:FID0099887. Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "FidelityBank",
    rawText: "Fidelity Bank: Your balance as at 08-JUL-2026 is NGN45,230.00",
    expected: "REJECT",
  },
];
