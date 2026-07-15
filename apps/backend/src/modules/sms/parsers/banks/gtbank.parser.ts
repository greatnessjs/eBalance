import { createRegexBankParser } from "../regexBankParserFactory";

export const gtbankParser = createRegexBankParser({
  bankName: "GTBank",
  senders: ["gtbank", "gtworld"],
  bodySignature: /GTWorld/i,
  debitPattern:
    /debit alert.*?amt:\s*NGN\s?(?<amount>[\d,]+\.\d{2}).*?desc:(?<desc>[^\n]+).*?date:(?<date>\d{1,2}[-/][A-Za-z]{3}[-/]\d{2,4}).*?ref:(?<ref>[A-Za-z0-9/-]+).*?bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /credit alert.*?amt:\s*NGN\s?(?<amount>[\d,]+\.\d{2}).*?desc:(?<desc>[^\n]+).*?date:(?<date>\d{1,2}[-/][A-Za-z]{3}[-/]\d{2,4}).*?ref:(?<ref>[A-Za-z0-9/-]+).*?bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
