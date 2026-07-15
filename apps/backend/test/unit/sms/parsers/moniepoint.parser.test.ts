import { moniepointParser } from "../../../../src/modules/sms/parsers/banks/moniepoint.parser";
import { moniepointFixtures } from "../../../fixtures/sms/moniepoint.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(moniepointParser, moniepointFixtures);
