import { createRegexBankParser } from "../regexBankParserFactory";

export const unionParser = createRegexBankParser({
  bankName: "Union Bank",
  senders: ["unionbank", "ubn"],
  bodySignature: /Union Bank/i,
  debitPattern:
    /NGN\s?(?<amount>[\d,]+\.\d{2})\s+debited from A\/C\s+\S+\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\s+for\s+(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Avail Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /NGN\s?(?<amount>[\d,]+\.\d{2})\s+credited to A\/C\s+\S+\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\s+for\s+(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Avail Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
