import type OpenAI from "openai";
import {
  AiProviderError,
  type CategorizationInput,
  type CategorizationResult,
  type ICategorizationProvider,
} from "../categorization.interface";

const TIMEOUT_MS = 5000;

export class OpenAiCategorizationProvider implements ICategorizationProvider {
  constructor(private readonly client: OpenAI, private readonly model: string) {}

  async categorize(input: CategorizationInput): Promise<CategorizationResult> {
    const categoryNames = input.candidateCategories.map((c) => c.name);

    const attempt = async (): Promise<CategorizationResult> => {
      const response = await this.client.chat.completions.create(
        {
          model: this.model,
          messages: [
            {
              role: "system",
              content:
                "You categorize personal finance transactions for a Nigerian budgeting app. " +
                `Reply with strict JSON: {"categoryName": string, "confidence": number between 0 and 1}. ` +
                `categoryName MUST be exactly one of: ${categoryNames.join(", ")}.`,
            },
            {
              role: "user",
              content: JSON.stringify({
                description: input.description ?? null,
                merchant: input.merchant ?? null,
                amount: input.amount ?? null,
                type: input.type ?? null,
              }),
            },
          ],
          response_format: { type: "json_object" },
          temperature: 0,
        },
        { timeout: TIMEOUT_MS }
      );

      const raw = response.choices[0]?.message?.content;
      if (!raw) throw new AiProviderError("OpenAI returned an empty response");

      const parsed = JSON.parse(raw) as { categoryName?: string; confidence?: number };
      const match = input.candidateCategories.find((c) => c.name === parsed.categoryName);
      const fallback = input.candidateCategories.find((c) => c.name === "Miscellaneous") ??
        input.candidateCategories[0];
      const resolved = match ?? fallback;

      return {
        categoryId: resolved?.id ?? "",
        categoryName: resolved?.name ?? "Miscellaneous",
        confidence: match ? Math.min(1, Math.max(0, parsed.confidence ?? 0.5)) : 0.3,
        provider: "openai",
      };
    };

    try {
      return await attempt();
    } catch {
      try {
        return await attempt();
      } catch (err) {
        throw new AiProviderError(err instanceof Error ? err.message : "OpenAI categorization failed");
      }
    }
  }
}
