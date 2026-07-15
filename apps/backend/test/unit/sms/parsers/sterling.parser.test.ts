import { sterlingParser } from "../../../../src/modules/sms/parsers/banks/sterling.parser";
import { sterlingFixtures } from "../../../fixtures/sms/sterling.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(sterlingParser, sterlingFixtures);
