import { createRegexBankParser } from "../regexBankParserFactory";

export const opayParser = createRegexBankParser({
  bankName: "OPay",
  senders: ["opay", "opayng"],
  bodySignature: /OPay/i,
  debitPattern:
    /payment of NGN\s?(?<amount>[\d,]+\.\d{2})\s+to\s+(?<desc>[^\n]+?)\s+on\s+(?<date>\d{4}-\d{1,2}-\d{1,2})\s+(?<time>\d{1,2}:\d{2}:\d{2}).*?Trans ID:\s*(?<ref>[A-Za-z0-9/-]+).*?Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /received NGN\s?(?<amount>[\d,]+\.\d{2})\s+from\s+(?<desc>[^\n]+?)\s+on\s+(?<date>\d{4}-\d{1,2}-\d{1,2})\s+(?<time>\d{1,2}:\d{2}:\d{2}).*?Trans ID:\s*(?<ref>[A-Za-z0-9/-]+).*?Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
