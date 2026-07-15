import { createRegexBankParser } from "../regexBankParserFactory";

export const fidelityParser = createRegexBankParser({
  bankName: "Fidelity Bank",
  senders: ["fidelitybank", "fidelity"],
  bodySignature: /Fidelity Bank/i,
  debitPattern:
    /Debit Alert!\s*NGN\s?(?<amount>[\d,]+\.\d{2})\s+removed from A\/C\s+\S+\s+on\s+(?<date>\d{1,2}-[A-Za-z]{3}-\d{2,4})\.\s*Narration:\s*(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /Credit Alert!\s*NGN\s?(?<amount>[\d,]+\.\d{2})\s+added to A\/C\s+\S+\s+on\s+(?<date>\d{1,2}-[A-Za-z]{3}-\d{2,4})\.\s*Narration:\s*(?<desc>[^.]+)\.\s*Ref:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Bal:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
