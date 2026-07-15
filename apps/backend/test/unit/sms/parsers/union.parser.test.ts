import { unionParser } from "../../../../src/modules/sms/parsers/banks/union.parser";
import { unionFixtures } from "../../../fixtures/sms/union.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(unionParser, unionFixtures);
