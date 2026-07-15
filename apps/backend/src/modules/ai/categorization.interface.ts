export interface CategorizationInput {
  description?: string;
  merchant?: string;
  amount?: number;
  type?: "INCOME" | "EXPENSE" | "TRANSFER";
  candidateCategories: { id: string; name: string }[];
}

export interface CategorizationResult {
  categoryId: string;
  categoryName: string;
  confidence: number;
  provider: "openai" | "mock" | "history";
}

export interface ICategorizationProvider {
  categorize(input: CategorizationInput): Promise<CategorizationResult>;
}

export class AiProviderError extends Error {}
