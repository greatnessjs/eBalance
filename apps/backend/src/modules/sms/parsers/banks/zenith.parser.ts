import { createRegexBankParser } from "../regexBankParserFactory";

export const zenithParser = createRegexBankParser({
  bankName: "Zenith Bank",
  senders: ["zenith", "zenithbank"],
  bodySignature: /\*966#/,
  debitPattern:
    /debited with NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\s+(?<time>\d{1,2}:\d{2}).*?desc:\s*(?<desc>[^.]+)\.\s*ref:\s*(?<ref>[A-Za-z0-9/-]+).*?bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /credited with NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\s+(?<time>\d{1,2}:\d{2}).*?desc:\s*(?<desc>[^.]+)\.\s*ref:\s*(?<ref>[A-Za-z0-9/-]+).*?bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
