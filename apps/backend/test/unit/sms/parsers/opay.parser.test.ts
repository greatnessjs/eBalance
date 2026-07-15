import { opayParser } from "../../../../src/modules/sms/parsers/banks/opay.parser";
import { opayFixtures } from "../../../fixtures/sms/opay.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(opayParser, opayFixtures);
