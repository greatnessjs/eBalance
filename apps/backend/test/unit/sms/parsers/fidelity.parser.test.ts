import { fidelityParser } from "../../../../src/modules/sms/parsers/banks/fidelity.parser";
import { fidelityFixtures } from "../../../fixtures/sms/fidelity.fixtures";
import { runParserFixtures } from "./runParserFixtures";

runParserFixtures(fidelityParser, fidelityFixtures);
