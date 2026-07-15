import { palmpayParser } from "../../../../src/modules/sms/parsers/banks/palmpay.parser";
import { palmpayFixtures } from "../../../fixtures/sms/palmpay.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(palmpayParser, palmpayFixtures);
