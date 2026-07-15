import { createRegexBankParser } from "../regexBankParserFactory";

export const moniepointParser = createRegexBankParser({
  bankName: "Moniepoint",
  senders: ["moniepoint", "moniepointmfb"],
  bodySignature: /Moniepoint MFB/i,
  debitPattern:
    /Debit Transaction of NGN\s?(?<amount>[\d,]+\.\d{2})\s+on your account\s+\S+\s+to\s+(?<desc>[^\n]+?)\s+on\s+(?<date>\d{1,2}-[A-Za-z]{3}-\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?:AM|PM)?).*?Ref:\s*(?<ref>[A-Za-z0-9/-]+).*?Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /Credit Transaction of NGN\s?(?<amount>[\d,]+\.\d{2})\s+on your account\s+\S+\s+from\s+(?<desc>[^\n]+?)\s+on\s+(?<date>\d{1,2}-[A-Za-z]{3}-\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?:AM|PM)?).*?Ref:\s*(?<ref>[A-Za-z0-9/-]+).*?Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
