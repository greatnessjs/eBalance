import type { SmsFixture } from "./types";

export const fcmbFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "FCMB",
    rawText:
      "FCMB: Your acct ...1234 was debited with NGN5,000.00 on 08/07/2026 12:30:00. Desc:DSTV SUBSCRIPTION. Ref:FCM0011223. Bal:NGN45,230.00",
    expected: { bankName: "FCMB", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "FCM0011223" },
  },
  {
    label: "standard credit alert",
    sender: "FCMB",
    rawText:
      "FCMB: Your acct ...1234 was credited with NGN20,000.00 on 08/07/2026 12:30:00. Desc:SALARY. Ref:FCM0011224. Bal:NGN65,230.00",
    expected: { bankName: "FCMB", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "FCM0011224" },
  },
  {
    label: "malformed alert missing desc is rejected",
    sender: "FCMB",
    rawText: "FCMB: Your acct ...1234 was debited with NGN5,000.00 on 08/07/2026 12:30:00. Ref:FCM0011223. Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "FCMB",
    rawText: "FCMB: Your account balance is NGN45,230.00",
    expected: "REJECT",
  },
];
