import type { SmsFixture } from "./types";

export const opayFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "OPay",
    rawText:
      "OPay: You have successfully made a payment of NGN5,000.00 to UBER NG on 2026-07-08 12:30:00. Trans ID:OPY123456789. Balance:NGN45,230.00",
    expected: { bankName: "OPay", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "OPY123456789" },
  },
  {
    label: "standard credit alert",
    sender: "OPay",
    rawText:
      "OPay: You have received NGN20,000.00 from JOHN DOE on 2026-07-08 12:30:00. Trans ID:OPY987654321. Balance:NGN70,000.00",
    expected: { bankName: "OPay", direction: "CREDIT", amount: 2000000, balanceAfter: 7000000, reference: "OPY987654321" },
  },
  {
    label: "malformed alert missing trans id is rejected",
    sender: "OPay",
    rawText: "OPay: You have successfully made a payment of NGN5,000.00 to UBER NG on 2026-07-08 12:30:00. Balance:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "OPay",
    rawText: "OPay: Your wallet balance is NGN45,230.00",
    expected: "REJECT",
  },
];
