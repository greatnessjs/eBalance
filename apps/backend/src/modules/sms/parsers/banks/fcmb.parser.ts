import { createRegexBankParser } from "../regexBankParserFactory";

export const fcmbParser = createRegexBankParser({
  bankName: "FCMB",
  senders: ["fcmb"],
  bodySignature: /FCMB/,
  debitPattern:
    /was debited with NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?::\d{2})?)\.\s*Desc:\s*(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /was credited with NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?::\d{2})?)\.\s*Desc:\s*(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
