import { wemaParser } from "../../../../src/modules/sms/parsers/banks/wema.parser";
import { wemaFixtures } from "../../../fixtures/sms/wema.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(wemaParser, wemaFixtures);
