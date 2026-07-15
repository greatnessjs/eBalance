import { createRegexBankParser } from "../regexBankParserFactory";

export const sterlingParser = createRegexBankParser({
  bankName: "Sterling Bank",
  senders: ["sterlingbank", "sterling"],
  bodySignature: /Sterling Bank/i,
  debitPattern:
    /A debit of NGN\s?(?<amount>[\d,]+\.\d{2})\s+occurred on\s+\S+\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\s+(?<time>\d{1,2}:\d{2}).*?Remark:\s*(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+).*?Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /A credit of NGN\s?(?<amount>[\d,]+\.\d{2})\s+occurred on\s+\S+\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\s+(?<time>\d{1,2}:\d{2}).*?Remark:\s*(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+).*?Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
