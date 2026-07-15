import { ubaParser } from "../../../../src/modules/sms/parsers/banks/uba.parser";
import { ubaFixtures } from "../../../fixtures/sms/uba.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(ubaParser, ubaFixtures);
