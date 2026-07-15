import type { Prisma, SmsParseStatus } from "@prisma/client";
import { prisma } from "../../config/prisma";

export const smsRepository = {
  findByDedupHash(dedupHash: string) {
    return prisma.rawSms.findUnique({ where: { dedupHash }, include: { transaction: { include: { category: true } } } });
  },

  findByIdForUser(userId: string, id: string) {
    return prisma.rawSms.findFirst({ where: { id, userId }, include: { transaction: true } });
  },

  listUnrecognized(userId: string) {
    return prisma.rawSms.findMany({
      where: { userId, parseStatus: "UNRECOGNIZED" },
      orderBy: { createdAt: "desc" },
    });
  },

  createRawSms(params: {
    userId: string;
    rawText: string;
    sender?: string;
    receivedAt: Date;
    detectedBank?: string | null;
    parseStatus: SmsParseStatus;
    parserVersion?: string | null;
    parsedPayload?: Prisma.InputJsonValue;
    dedupHash?: string | null;
    errorMessage?: string | null;
  }) {
    return prisma.rawSms.create({ data: params });
  },

  updateRawSms(id: string, data: Prisma.RawSmsUpdateInput) {
    return prisma.rawSms.update({ where: { id }, data });
  },

  createTransactionForRawSms(rawSmsId: string, data: Omit<Prisma.TransactionUncheckedCreateInput, "rawSmsId">) {
    return prisma.transaction.create({ data: { ...data, rawSmsId }, include: { category: true } });
  },

  updateTransactionCategory(transactionId: string, categoryId: string) {
    return prisma.transaction.update({ where: { id: transactionId }, data: { categoryId }, include: { category: true } });
  },
};
