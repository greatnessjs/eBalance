import { accessParser } from "../../../../src/modules/sms/parsers/banks/access.parser";
import { accessFixtures } from "../../../fixtures/sms/access.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(accessParser, accessFixtures);
