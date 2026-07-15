import type { SmsFixture } from "./types";

export const gtbankFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "GTBank",
    rawText:
      "GTWorld Debit Alert!\nAcct:...1234\nAmt:NGN 5,000.00\nDesc:POS PURCHASE AMAZON\nDate:08-JUL-2026\nRef:000123456789\nBal:NGN 45,230.00",
    expected: {
      bankName: "GTBank",
      direction: "DEBIT",
      amount: 500000,
      balanceAfter: 4523000,
      reference: "000123456789",
    },
  },
  {
    label: "standard credit alert",
    sender: "GTBank",
    rawText:
      "GTWorld Credit Alert!\nAcct:...1234\nAmt:NGN 20,000.00\nDesc:TRANSFER FROM JOHN DOE\nDate:08-JUL-2026\nRef:000998877665\nBal:NGN 65,230.00",
    expected: {
      bankName: "GTBank",
      direction: "CREDIT",
      amount: 2000000,
      balanceAfter: 6523000,
      reference: "000998877665",
    },
  },
  {
    label: "malformed debit alert missing amount is rejected",
    sender: "GTBank",
    rawText: "GTWorld Debit Alert!\nAcct:...1234\nDesc:POS PURCHASE\nDate:08-JUL-2026\nRef:000123456789\nBal:NGN 45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "GTBank",
    rawText: "Your GTWorld balance as at 08-JUL-2026 is NGN45,230.00. Dial *737# for more.",
    expected: "REJECT",
  },
];
