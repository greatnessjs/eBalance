import { createRegexBankParser } from "../regexBankParserFactory";

export const firstbankParser = createRegexBankParser({
  bankName: "FirstBank",
  senders: ["firstbank", "fbnmobile"],
  bodySignature: /FirstBank/i,
  debitPattern:
    /debited NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?::\d{2})?)\s+Narration:\s*(?<desc>[^\n]+?)\s+Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Available Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /credited NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}(?::\d{2})?)\s+Narration:\s*(?<desc>[^\n]+?)\s+Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Available Balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
