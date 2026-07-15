import { prisma } from "../../config/prisma";

export const categorizationRepository = {
  /**
   * Cheapest non-ML win: if the user has previously corrected a transaction
   * with a near-identical description/merchant to this one, prefer that
   * over calling the AI provider at all.
   */
  async findHistoricalCorrection(userId: string, normalizedDescription: string) {
    if (!normalizedDescription) return null;
    const corrections = await prisma.categoryCorrection.groupBy({
      by: ["correctedCategoryId"],
      where: { userId, descriptionSnapshot: normalizedDescription },
      _count: { correctedCategoryId: true },
      orderBy: { _count: { correctedCategoryId: "desc" } },
      take: 1,
    });
    return corrections[0] ?? null;
  },

  recordCorrection(params: {
    userId: string;
    transactionId: string;
    descriptionSnapshot: string;
    suggestedCategoryId: string | null;
    correctedCategoryId: string;
    aiConfidence?: number;
    aiProvider?: string;
  }) {
    return prisma.categoryCorrection.create({ data: params });
  },
};
