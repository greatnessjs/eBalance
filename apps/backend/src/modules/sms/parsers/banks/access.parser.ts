import { createRegexBankParser } from "../regexBankParserFactory";

export const accessParser = createRegexBankParser({
  bankName: "Access Bank",
  senders: ["accessbank", "access"],
  bodySignature: /Access Bank/i,
  debitPattern:
    /a debit of NGN\s?(?<amount>[\d,]+\.\d{2}).*?account\s+\S+\s+to\s+(?<desc>[^.]+)\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /received NGN\s?(?<amount>[\d,]+\.\d{2}).*?account\s+\S+\s+from\s+(?<desc>[^.]+)\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
