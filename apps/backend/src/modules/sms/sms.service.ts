import { ApiError } from "../../lib/apiError";
import { computeSmsDedupHash } from "../../lib/hash";
import { formatMoney } from "../../lib/money";
import { categorizationService } from "../ai/categorization.service";
import { budgetNotificationService } from "../budgets/budgetNotification.service";
import { pushService } from "../devices/push.service";
import { parseSms } from "./parsers/parserRegistry";
import { normalizeParsedSms } from "./parsers/normalizer";
import { smsRepository } from "./sms.repository";
import type { ConvertRawSmsInput, IngestSmsInput } from "./sms.schemas";

async function tryAutoCategorize(userId: string, transactionId: string, merchant: string | null, amount: number, type: "INCOME" | "EXPENSE") {
  try {
    const suggestion = await categorizationService.categorizeForUser(userId, {
      merchant: merchant ?? undefined,
      amount,
      type,
    });
    if (suggestion.categoryId) {
      const transaction = await smsRepository.updateTransactionCategory(transactionId, suggestion.categoryId);
      if (type === "EXPENSE") {
        await budgetNotificationService.checkThresholdsForCategory({
          userId,
          categoryId: suggestion.categoryId,
          month: transaction.occurredAt.getUTCMonth() + 1,
          year: transaction.occurredAt.getUTCFullYear(),
        });
      }
      return transaction;
    }
  } catch {
    // Categorization must never block SMS ingest — leave uncategorized.
  }
  return null;
}

export const smsService = {
  async ingest(userId: string, input: IngestSmsInput) {
    const parsed = parseSms({ rawText: input.rawText, sender: input.sender, receivedAt: input.receivedAt });

    if (!parsed) {
      const rawSms = await smsRepository.createRawSms({
        userId,
        rawText: input.rawText,
        sender: input.sender,
        receivedAt: input.receivedAt,
        parseStatus: "UNRECOGNIZED",
        errorMessage: "No bank parser recognized this message",
      });
      void pushService.sendToUser(userId, {
        title: "Couldn't read a bank message",
        body: "Tap to review and add it manually.",
        data: { type: "SMS_UNRECOGNIZED", rawSmsId: rawSms.id },
      });
      return { rawSmsId: rawSms.id, parseStatus: rawSms.parseStatus, transaction: null, parsed: null };
    }

    const dedupHash = computeSmsDedupHash({
      bankName: parsed.bankName,
      amount: parsed.amount,
      reference: parsed.reference,
      occurredAt: parsed.occurredAt,
      balanceAfter: parsed.balanceAfter,
    });

    const existing = await smsRepository.findByDedupHash(dedupHash);
    if (existing) {
      return {
        rawSmsId: existing.id,
        parseStatus: existing.parseStatus,
        transaction: existing.transaction,
        parsed,
        alreadyImported: true,
      };
    }

    const rawSms = await smsRepository.createRawSms({
      userId,
      rawText: input.rawText,
      sender: input.sender,
      receivedAt: input.receivedAt,
      detectedBank: parsed.bankName,
      parseStatus: "PARSED",
      parserVersion: "v1",
      parsedPayload: JSON.parse(JSON.stringify(parsed)),
      dedupHash,
    });

    let transaction = await smsRepository.createTransactionForRawSms(rawSms.id, normalizeParsedSms(parsed, userId, rawSms.id));

    const type = parsed.direction === "DEBIT" ? "EXPENSE" : "INCOME";
    const amountLabel = formatMoney(parsed.amount, parsed.currency);
    void pushService.sendToUser(userId, {
      title: type === "EXPENSE" ? "Expense detected" : "Money in",
      body: parsed.merchant
        ? `${amountLabel} ${type === "EXPENSE" ? "at" : "from"} ${parsed.merchant} — tap to review`
        : `${amountLabel} ${type === "EXPENSE" ? "spent" : "received"} — tap to review`,
      data: { type: "TRANSACTION_CREATED", transactionId: transaction.id },
    });

    const categorized = await tryAutoCategorize(userId, transaction.id, parsed.merchant, parsed.amount, type);
    if (categorized) transaction = categorized;

    return { rawSmsId: rawSms.id, parseStatus: rawSms.parseStatus, transaction, parsed };
  },

  async ingestBatch(userId: string, messages: IngestSmsInput[]) {
    const results = [];
    for (const message of messages) {
      // eslint-disable-next-line no-await-in-loop
      results.push(await this.ingest(userId, message));
    }
    return results;
  },

  unrecognized(userId: string) {
    return smsRepository.listUnrecognized(userId);
  },

  async convert(userId: string, rawSmsId: string, input: ConvertRawSmsInput) {
    const rawSms = await smsRepository.findByIdForUser(userId, rawSmsId);
    if (!rawSms) {
      throw ApiError.notFound("Raw SMS not found");
    }
    if (rawSms.transaction) {
      throw ApiError.conflict("This SMS has already been converted to a transaction");
    }

    const transaction = await smsRepository.createTransactionForRawSms(rawSmsId, {
      userId,
      categoryId: input.categoryId ?? null,
      type: input.type,
      amount: input.amount,
      currency: input.currency,
      merchant: input.merchant,
      notes: input.notes,
      sourceAccount: input.sourceAccount,
      bankName: input.bankName,
      occurredAt: input.occurredAt,
      origin: "MANUAL",
    });

    await smsRepository.updateRawSms(rawSmsId, { parseStatus: "PARSED" });

    if (transaction.type === "EXPENSE" && transaction.categoryId) {
      await budgetNotificationService.checkThresholdsForCategory({
        userId,
        categoryId: transaction.categoryId,
        month: transaction.occurredAt.getUTCMonth() + 1,
        year: transaction.occurredAt.getUTCFullYear(),
      });
    }

    return transaction;
  },
};
