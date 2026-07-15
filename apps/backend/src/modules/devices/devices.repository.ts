import type { DevicePlatform } from "@prisma/client";
import { prisma } from "../../config/prisma";

export const devicesRepository = {
  upsertToken(userId: string, token: string, platform: DevicePlatform) {
    return prisma.deviceToken.upsert({
      where: { token },
      update: { userId, platform },
      create: { userId, token, platform },
    });
  },

  deleteToken(userId: string, token: string) {
    return prisma.deviceToken.deleteMany({ where: { userId, token } });
  },

  listTokensForUser(userId: string) {
    return prisma.deviceToken.findMany({ where: { userId } });
  },

  deleteTokens(tokens: string[]) {
    return prisma.deviceToken.deleteMany({ where: { token: { in: tokens } } });
  },

  countTokensForUser(userId: string) {
    return prisma.deviceToken.count({ where: { userId } });
  },

  listUserIdsWithTokens() {
    return prisma.deviceToken.findMany({
      select: { userId: true },
      distinct: ["userId"],
    });
  },
};
