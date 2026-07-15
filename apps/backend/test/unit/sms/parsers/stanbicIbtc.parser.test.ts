import { stanbicIbtcParser } from "../../../../src/modules/sms/parsers/banks/stanbicIbtc.parser";
import { stanbicIbtcFixtures } from "../../../fixtures/sms/stanbicIbtc.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(stanbicIbtcParser, stanbicIbtcFixtures);
