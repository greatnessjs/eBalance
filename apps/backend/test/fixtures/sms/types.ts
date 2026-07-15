import type { ParsedSmsTransaction } from "../../../src/modules/sms/parsers/bankParser.interface";

export interface SmsFixture {
  label: string;
  sender: string;
  rawText: string;
  /** "REJECT" means the parser must NOT successfully parse this message. */
  expected: Partial<ParsedSmsTransaction> | "REJECT";
}
