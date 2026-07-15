import { createRegexBankParser } from "../regexBankParserFactory";

export const wemaParser = createRegexBankParser({
  bankName: "Wema Bank",
  senders: ["wemabank", "alat"],
  bodySignature: /Wema Bank|ALAT/i,
  debitPattern:
    /NGN\s?(?<amount>[\d,]+\.\d{2})\s+was debited from your (?:ALAT )?account\s+\S+\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+for\s+(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /NGN\s?(?<amount>[\d,]+\.\d{2})\s+was credited to your (?:ALAT )?account\s+\S+\s+on\s+(?<date>\d{1,2}\/\d{1,2}\/\d{2,4})\s+for\s+(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
