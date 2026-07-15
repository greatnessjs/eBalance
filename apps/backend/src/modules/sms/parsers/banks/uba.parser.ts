import { createRegexBankParser } from "../regexBankParserFactory";

export const ubaParser = createRegexBankParser({
  bankName: "UBA",
  senders: ["uba", "ubaalert"],
  bodySignature: /UBA Plc/i,
  debitPattern:
    /NGN\s?(?<amount>[\d,]+\.\d{2})\s+debited from A\/C\s+\S+\s+on\s+(?<date>\d{1,2}-[A-Za-z]{3}-\d{2,4})\s+for\s+(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /NGN\s?(?<amount>[\d,]+\.\d{2})\s+credited to A\/C\s+\S+\s+on\s+(?<date>\d{1,2}-[A-Za-z]{3}-\d{2,4})\s+for\s+(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
