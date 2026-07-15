import { createRegexBankParser } from "../regexBankParserFactory";

export const keystoneParser = createRegexBankParser({
  bankName: "Keystone Bank",
  senders: ["keystonebank", "keystone"],
  bodySignature: /Keystone Bank/i,
  debitPattern:
    /Debit of NGN\s?(?<amount>[\d,]+\.\d{2})\s+on account\s+\S+\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?::\d{2})?)\s+for\s+(?<desc>[^\n]+?)\s+Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /Credit of NGN\s?(?<amount>[\d,]+\.\d{2})\s+on account\s+\S+\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?::\d{2})?)\s+for\s+(?<desc>[^\n]+?)\s+Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
