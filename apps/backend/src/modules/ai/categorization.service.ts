import { config } from "../../config/env";
import { openaiClient } from "../../config/openai";
import { categoriesRepository } from "../categories/categories.repository";
import type { CategorizationInput, CategorizationResult, ICategorizationProvider } from "./categorization.interface";
import { AiProviderError } from "./categorization.interface";
import { MockCategorizationProvider } from "./providers/mock.provider";
import { OpenAiCategorizationProvider } from "./providers/openai.provider";
import { categorizationRepository } from "./categorization.repository";

export function createCategorizationProvider(): ICategorizationProvider {
  if (config.OPENAI_API_KEY && openaiClient) {
    return new OpenAiCategorizationProvider(openaiClient, config.OPENAI_MODEL);
  }
  return new MockCategorizationProvider();
}

const provider = createCategorizationProvider();
const fallbackProvider = new MockCategorizationProvider();

function normalizeDescription(input: CategorizationInput): string {
  return `${input.merchant ?? ""} ${input.description ?? ""}`.trim().toLowerCase();
}

export const categorizationService = {
  /**
   * Never throws — categorization failures should never block a transaction
   * from being saved. Callers get a best-effort suggestion, worst case the
   * mock provider's keyword fallback.
   */
  async categorizeForUser(userId: string, input: Omit<CategorizationInput, "candidateCategories">): Promise<CategorizationResult> {
    const categories = await categoriesRepository.listForUser(userId);
    const candidateCategories = categories.map((c) => ({ id: c.id, name: c.name }));
    const fullInput: CategorizationInput = { ...input, candidateCategories };

    const normalized = normalizeDescription(fullInput);
    const historical = await categorizationRepository.findHistoricalCorrection(userId, normalized);
    if (historical) {
      const category = categories.find((c) => c.id === historical.correctedCategoryId);
      if (category) {
        return { categoryId: category.id, categoryName: category.name, confidence: 0.9, provider: "history" };
      }
    }

    try {
      return await provider.categorize(fullInput);
    } catch (err) {
      if (err instanceof AiProviderError) {
        return fallbackProvider.categorize(fullInput);
      }
      throw err;
    }
  },

  recordFeedback(params: {
    userId: string;
    transactionId: string;
    descriptionSnapshot: string;
    suggestedCategoryId: string | null;
    correctedCategoryId: string;
    aiConfidence?: number;
    aiProvider?: string;
  }) {
    return categorizationRepository.recordCorrection({
      ...params,
      descriptionSnapshot: params.descriptionSnapshot.trim().toLowerCase(),
    });
  },
};
