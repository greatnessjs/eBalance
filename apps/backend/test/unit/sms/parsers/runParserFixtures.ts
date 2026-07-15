import type { BankSmsParser } from "../../../../src/modules/sms/parsers/bankParser.interface";
import type { SmsFixture } from "../../../fixtures/sms/types";

/**
 * Shared assertion runner so each bank's test file only needs to supply
 * its parser + fixtures, keeping ~15 near-identical test files down to a
 * one-line call each.
 */
export function runParserFixtures(parser: BankSmsParser, fixtures: SmsFixture[]) {
  describe(`${parser.bankName} parser`, () => {
    for (const fixture of fixtures) {
      it(fixture.label, () => {
        const sms = { rawText: fixture.rawText, sender: fixture.sender, receivedAt: new Date("2026-07-08T12:00:00Z") };

        if (fixture.expected === "REJECT") {
          if (parser.canParse(sms)) {
            expect(() => parser.parse(sms)).toThrow();
          } else {
            expect(parser.canParse(sms)).toBe(false);
          }
          return;
        }

        expect(parser.canParse(sms)).toBe(true);
        const result = parser.parse(sms);
        expect(result).toMatchObject(fixture.expected);
      });
    }
  });
}
