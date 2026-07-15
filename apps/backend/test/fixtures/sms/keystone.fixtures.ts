import type { SmsFixture } from "./types";

export const keystoneFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "KeystoneBank",
    rawText:
      "Keystone Bank: Debit of NGN5,000.00 on account ...1234 on 08/07/2026 12:30:00 for SCHOOL FEES Ref:KEY0012345 Balance:NGN45,230.00",
    expected: { bankName: "Keystone Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "KEY0012345" },
  },
  {
    label: "standard credit alert",
    sender: "KeystoneBank",
    rawText:
      "Keystone Bank: Credit of NGN20,000.00 on account ...1234 on 08/07/2026 12:30:00 for SALARY Ref:KEY0012346 Balance:NGN65,230.00",
    expected: { bankName: "Keystone Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "KEY0012346" },
  },
  {
    label: "malformed alert missing reference is rejected",
    sender: "KeystoneBank",
    rawText: "Keystone Bank: Debit of NGN5,000.00 on account ...1234 on 08/07/2026 12:30:00 for SCHOOL FEES Balance:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "KeystoneBank",
    rawText: "Keystone Bank: Your account balance is NGN45,230.00",
    expected: "REJECT",
  },
];
