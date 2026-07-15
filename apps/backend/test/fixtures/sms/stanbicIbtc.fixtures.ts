import type { SmsFixture } from "./types";

export const stanbicIbtcFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "StanbicIBTC",
    rawText:
      "Stanbic IBTC: Your account ...1234 has been debited NGN5,000.00 on 08/07/2026 12:30. Desc:SHOPRITE PURCHASE Ref:SIB0012345 Bal:NGN45,230.00",
    expected: { bankName: "Stanbic IBTC", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "SIB0012345" },
  },
  {
    label: "standard credit alert",
    sender: "StanbicIBTC",
    rawText:
      "Stanbic IBTC: Your account ...1234 has been credited NGN20,000.00 on 08/07/2026 12:30. Desc:SALARY Ref:SIB0012346 Bal:NGN65,230.00",
    expected: { bankName: "Stanbic IBTC", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "SIB0012346" },
  },
  {
    label: "malformed alert missing reference is rejected",
    sender: "StanbicIBTC",
    rawText: "Stanbic IBTC: Your account ...1234 has been debited NGN5,000.00 on 08/07/2026 12:30. Desc:SHOPRITE PURCHASE Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "StanbicIBTC",
    rawText: "Stanbic IBTC: Your account balance is NGN45,230.00",
    expected: "REJECT",
  },
];
