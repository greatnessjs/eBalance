import type { CategorizationInput, CategorizationResult, ICategorizationProvider } from "../categorization.interface";

/**
 * Deterministic keyword-matching provider. This is not just a test double —
 * it's the real runtime provider whenever OPENAI_API_KEY is unset, so local
 * dev and CI never require a real API key.
 */
const KEYWORD_TO_CATEGORY: { keywords: string[]; categoryName: string }[] = [
  { keywords: ["uber", "bolt", "taxify", "indriver"], categoryName: "Transport" },
  { keywords: ["chicken republic", "kfc", "dominos", "cold stone"], categoryName: "Food" },
  { keywords: ["jumia", "konga", "shein", "temu"], categoryName: "Shopping" },
  { keywords: ["shoprite", "spar", "market square"], categoryName: "Groceries" },
  { keywords: ["netflix", "spotify", "showmax", "prime video"], categoryName: "Entertainment" },
  { keywords: ["dstv", "gotv", "startimes"], categoryName: "Bills" },
  { keywords: ["ikeja electric", "ekedc", "aedc", "phcn", "nepa"], categoryName: "Bills" },
  { keywords: ["school", "tuition", "fees"], categoryName: "Education" },
  { keywords: ["hospital", "pharmacy", "clinic", "medplus"], categoryName: "Health" },
  { keywords: ["rent", "landlord"], categoryName: "Rent" },
];

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

export class MockCategorizationProvider implements ICategorizationProvider {
  async categorize(input: CategorizationInput): Promise<CategorizationResult> {
    const haystack = normalize(`${input.merchant ?? ""} ${input.description ?? ""}`);
    const fallback = input.candidateCategories.find((c) => c.name === "Miscellaneous") ??
      input.candidateCategories[0];

    for (const rule of KEYWORD_TO_CATEGORY) {
      if (rule.keywords.some((kw) => haystack.includes(kw))) {
        const match = input.candidateCategories.find((c) => c.name === rule.categoryName);
        if (match) {
          return { categoryId: match.id, categoryName: match.name, confidence: 0.85, provider: "mock" };
        }
      }
    }

    return {
      categoryId: fallback?.id ?? "",
      categoryName: fallback?.name ?? "Miscellaneous",
      confidence: 0.3,
      provider: "mock",
    };
  }
}
