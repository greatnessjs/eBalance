import type { SmsFixture } from "./types";

export const zenithFixtures: SmsFixture[] = [
  {
    label: "standard debit alert",
    sender: "Zenith",
    rawText:
      "ZenithAlert: Your A/C ...1234 has been debited with NGN5,000.00 on 08-07-2026 09:15. Desc: NIP/ATM WITHDRAWAL. Ref:ZEN12345678. Avail Bal:NGN45,230.00. *966# for loans",
    expected: { bankName: "Zenith Bank", direction: "DEBIT", amount: 500000, balanceAfter: 4523000, reference: "ZEN12345678" },
  },
  {
    label: "standard credit alert",
    sender: "Zenith",
    rawText:
      "ZenithAlert: Your A/C ...1234 has been credited with NGN20,000.00 on 08-07-2026 09:15. Desc: TRANSFER. Ref:ZEN99887766. Avail Bal:NGN65,230.00. *966# for loans",
    expected: { bankName: "Zenith Bank", direction: "CREDIT", amount: 2000000, balanceAfter: 6523000, reference: "ZEN99887766" },
  },
  {
    label: "malformed alert missing reference is rejected",
    sender: "Zenith",
    rawText: "ZenithAlert: Your A/C ...1234 has been debited with NGN5,000.00 on 08-07-2026 09:15. Desc: NIP/ATM WITHDRAWAL. Avail Bal:NGN45,230.00",
    expected: "REJECT",
  },
  {
    label: "non-transactional balance enquiry is rejected",
    sender: "Zenith",
    rawText: "Zenith: Dial *966# to check your balance of NGN45,230.00",
    expected: "REJECT",
  },
];
