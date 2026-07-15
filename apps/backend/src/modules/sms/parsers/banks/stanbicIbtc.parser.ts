import { createRegexBankParser } from "../regexBankParserFactory";

export const stanbicIbtcParser = createRegexBankParser({
  bankName: "Stanbic IBTC",
  senders: ["stanbicibtc", "stanbic"],
  bodySignature: /Stanbic IBTC/i,
  debitPattern:
    /account\s+\S+\s+has been debited NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}).*?Desc:\s*(?<desc>[^\n]+?)\s+Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /account\s+\S+\s+has been credited NGN\s?(?<amount>[\d,]+\.\d{2})\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+(?<time>\d{1,2}:\d{2}).*?Desc:\s*(?<desc>[^\n]+?)\s+Ref:\s*(?<ref>[A-Za-z0-9/-]+)\s+Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
