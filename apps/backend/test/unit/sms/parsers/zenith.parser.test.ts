import { zenithParser } from "../../../../src/modules/sms/parsers/banks/zenith.parser";
import { zenithFixtures } from "../../../fixtures/sms/zenith.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(zenithParser, zenithFixtures);
