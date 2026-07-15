import { fcmbParser } from "../../../../src/modules/sms/parsers/banks/fcmb.parser";
import { fcmbFixtures } from "../../../fixtures/sms/fcmb.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(fcmbParser, fcmbFixtures);
