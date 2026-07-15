import type { BankSmsParser, ParsedSmsTransaction } from "./bankParser.interface";
import { accessParser } from "./banks/access.parser";
import { gtbankParser } from "./banks/gtbank.parser";
import { zenithParser } from "./banks/zenith.parser";
import { ubaParser } from "./banks/uba.parser";
import { firstbankParser } from "./banks/firstbank.parser";
import { opayParser } from "./banks/opay.parser";
import { palmpayParser } from "./banks/palmpay.parser";
import { moniepointParser } from "./banks/moniepoint.parser";
import { wemaParser } from "./banks/wema.parser";
import { sterlingParser } from "./banks/sterling.parser";
import { fcmbParser } from "./banks/fcmb.parser";
import { fidelityParser } from "./banks/fidelity.parser";
import { stanbicIbtcParser } from "./banks/stanbicIbtc.parser";
import { unionParser } from "./banks/union.parser";
import { keystoneParser } from "./banks/keystone.parser";

export const bankParsers: BankSmsParser[] = [
  gtbankParser,
  accessParser,
  opayParser,
  moniepointParser,
  zenithParser,
  ubaParser,
  firstbankParser,
  palmpayParser,
  wemaParser,
  sterlingParser,
  fcmbParser,
  fidelityParser,
  stanbicIbtcParser,
  unionParser,
  keystoneParser,
];

export function parseSms(sms: {
  rawText: string;
  sender?: string;
  receivedAt: Date;
}): ParsedSmsTransaction | null {
  for (const parser of bankParsers) {
    if (!parser.canParse(sms)) continue;
    try {
      return parser.parse(sms);
    } catch {
      // This parser claimed the SMS but couldn't extract fields — try the
      // next candidate rather than giving up immediately.
      continue;
    }
  }
  return null;
}
