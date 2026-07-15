import { gtbankParser } from "../../../../src/modules/sms/parsers/banks/gtbank.parser";
import { gtbankFixtures } from "../../../fixtures/sms/gtbank.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(gtbankParser, gtbankFixtures);
