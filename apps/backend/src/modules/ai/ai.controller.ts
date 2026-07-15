import { Request, Response } from "express";
import { ApiError } from "../../lib/apiError";
import { prisma } from "../../config/prisma";
import { categorizationService } from "./categorization.service";
import type { CategorizeFeedbackInput, CategorizeInput } from "./ai.schemas";

export const aiController = {
  async categorize(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const result = await categorizationService.categorizeForUser(req.user.id, req.body as CategorizeInput);
    res.status(200).json(result);
  },

  async categorizeFeedback(req: Request, res: Response) {
    if (!req.user) throw ApiError.unauthorized();
    const input = req.body as CategorizeFeedbackInput;

    const transaction = await prisma.transaction.findFirst({
      where: { id: input.transactionId, userId: req.user.id },
    });
    if (!transaction) throw ApiError.notFound("Transaction not found");

    await categorizationService.recordFeedback({
      userId: req.user.id,
      transactionId: input.transactionId,
      descriptionSnapshot: `${transaction.merchant ?? ""} ${transaction.description ?? ""}`,
      suggestedCategoryId: input.suggestedCategoryId ?? null,
      correctedCategoryId: input.correctedCategoryId,
      aiConfidence: input.aiConfidence,
      aiProvider: input.aiProvider,
    });

    res.status(204).send();
  },
};
