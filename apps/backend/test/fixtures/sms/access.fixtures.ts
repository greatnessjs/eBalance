import type { SmsFixture } from "./types";

export const accessFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "AccessBank",
    rawText:
      "Access Bank Plc: You have a debit of NGN5,000.00 on your account ...1234 to POS TRANSACTION on 08/07/2026. Ref: ACC0011223. Bal: NGN45,230.00",
    expected: { bankName: "Access Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "ACC0011223" },
  },
  {
    label: "standard credit alert",
    sender: "AccessBank",
    rawText:
      "Access Bank Plc: You have received NGN20,000.00 on your account ...1234 from JOHN DOE on 08/07/2026. Ref: ACC0099887. Bal: NGN70,000.00",
    expected: { bankName: "Access Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 7000000, reference: "ACC0099887" },
  },
  {
    label: "malformed alert missing reference is rejected",
    sender: "AccessBank",
    rawText: "Access Bank Plc: You have a debit of NGN5,000.00 on your account ...1234 to POS TRANSACTION on 08/07/2026. Bal: NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "AccessBank",
    rawText: "Access Bank Plc: Your account balance as at 08/07/2026 is NGN45,230.00",
    expected: "REJECT",
  },
];
