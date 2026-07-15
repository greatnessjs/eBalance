import type { BankSmsParser, ParsedSmsTransaction } from "./bankParser.interface";
import { SmsParseError } from "./bankParser.interface";
import { parseAmountToKobo, parseFlexibleDate } from "./parseUtils";

export interface RegexBankParserConfig {
  bankName: string;
  /** Known alphanumeric sender IDs for this bank (case-insensitive). */
  senders: string[];
  /** A distinctive substring found in this bank's alert body, used as a
   *  fallback signature when `sender` is missing (e.g. iOS paste flow). */
  bodySignature: RegExp;
  debitPattern: RegExp;
  creditPattern: RegExp;
}

/**
 * Shared boilerplate (sender/signature matching, group extraction, error
 * handling) for the common "labelled fields in a short alert" bank SMS
 * shape. Each bank still owns its own regexes/config so a single bank's
 * format change is a one-file diff — this factory just removes repetition
 * of the surrounding canParse/parse plumbing across ~15 near-identical files.
 */
export function createRegexBankParser(config: RegexBankParserConfig): BankSmsParser {
  const { bankName, senders, bodySignature, debitPattern, creditPattern } = config;
  const lowerSenders = senders.map((s) => s.toLowerCase());

  function matchesSender(sender?: string): boolean {
    if (!sender) return false;
    const normalized = sender.toLowerCase();
    return lowerSenders.some((s) => normalized.includes(s));
  }

  return {
    bankName,

    canParse(sms) {
      if (matchesSender(sms.sender)) return true;
      return bodySignature.test(sms.rawText);
    },

    parse(sms): ParsedSmsTransaction {
      const debitMatch = debitPattern.exec(sms.rawText);
      const match = debitMatch ?? creditPattern.exec(sms.rawText);
      const direction: "DEBIT" | "CREDIT" = debitMatch ? "DEBIT" : "CREDIT";

      if (!match?.groups?.amount) {
        throw new SmsParseError(`${bankName} parser: no debit/credit pattern matched`);
      }

      const { amount, ref, date, time, balance, desc } = match.groups;

      return {
        bankName,
        direction,
        amount: parseAmountToKobo(amount),
        currency: "NGN",
        balanceAfter: balance ? parseAmountToKobo(balance) : null,
        merchant: desc?.trim() || null,
        reference: ref?.trim() || null,
        occurredAt: parseFlexibleDate(date, time, sms.receivedAt),
        raw: { ...match.groups },
      };
    },
  };
}
