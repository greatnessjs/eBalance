import { createRegexBankParser } from "../regexBankParserFactory";

export const palmpayParser = createRegexBankParser({
  bankName: "PalmPay",
  senders: ["palmpay"],
  bodySignature: /PalmPay/i,
  debitPattern:
    /Payment of NGN\s?(?<amount>[\d,]+(?:\.\d{2})?)\s+to\s+(?<desc>[^\n]+?)\s+successful\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\.\s*Ref No:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Available balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
  creditPattern:
    /Receipt of NGN\s?(?<amount>[\d,]+(?:\.\d{2})?)\s+from\s+(?<desc>[^\n]+?)\s+successful\s+on\s+(?<date>\d{1,2}-\d{1,2}-\d{2,4})\.\s*Ref No:\s*(?<ref>[A-Za-z0-9/-]+)\.\s*Available balance:\s*NGN\s?(?<balance>[\d,]+\.\d{2})/is,
});
