import { keystoneParser } from "../../../../src/modules/sms/parsers/banks/keystone.parser";
import { keystoneFixtures } from "../../../fixtures/sms/keystone.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(keystoneParser, keystoneFixtures);
