import type { SmsFixture } from "./types";

export const firstbankFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "FirstBank",
    rawText:
      "FirstBank: Your account ...1234 has been debited NGN5,000.00 on 08/07/2026 12:30:00 Narration:POS/ATM UBER TRIP Ref:FBN0012345 Available Balance:NGN45,230.00",
    expected: { bankName: "FirstBank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "FBN0012345" },
  },
  {
    label: "standard credit alert",
    sender: "FirstBank",
    rawText:
      "FirstBank: Your account ...1234 has been credited NGN20,000.00 on 08/07/2026 12:30:00 Narration:TRANSFER RECEIVED Ref:FBN0012346 Available Balance:NGN65,230.00",
    expected: { bankName: "FirstBank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "FBN0012346" },
  },
  {
    label: "malformed alert missing balance is rejected",
    sender: "FirstBank",
    rawText: "FirstBank: Your account ...1234 has been debited NGN5,000.00 on 08/07/2026 12:30:00 Narration:POS/ATM UBER TRIP Ref:FBN0012345",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "FirstBank",
    rawText: "FirstBank: Dial *894# to check your balance",
    expected: "REJECT",
  },
];
