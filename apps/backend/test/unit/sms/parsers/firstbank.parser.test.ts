import { firstbankParser } from "../../../../src/modules/sms/parsers/banks/firstbank.parser";
import { firstbankFixtures } from "../../../fixtures/sms/firstbank.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(firstbankParser, firstbankFixtures);
