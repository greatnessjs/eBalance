import { prisma } from "../../config/prisma";
import { sha256 } from "../../lib/hash";

export const authRepository = {
  findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  findEmailCredential(userId: string) {
    return prisma.authCredential.findFirst({ where: { userId, provider: "EMAIL" } });
  },

  findEmailCredentialByEmail(email: string) {
    return prisma.authCredential.findUnique({
      where: { provider_providerId: { provider: "EMAIL", providerId: email } },
    });
  },

  createUserWithEmailCredential(params: { email: string; fullName: string; passwordHash: string }) {
    return prisma.user.create({
      data: {
        email: params.email,
        fullName: params.fullName,
        passwordHash: params.passwordHash,
        authCredentials: {
          create: { provider: "EMAIL", providerId: params.email, secret: params.passwordHash },
        },
      },
    });
  },

  createRefreshToken(params: {
    userId: string;
    token: string;
    expiresAt: Date;
    userAgent?: string;
    ipAddress?: string;
  }) {
    return prisma.refreshToken.create({
      data: {
        userId: params.userId,
        tokenHash: sha256(params.token),
        expiresAt: params.expiresAt,
        userAgent: params.userAgent,
        ipAddress: params.ipAddress,
      },
    });
  },

  findRefreshTokenByToken(token: string) {
    return prisma.refreshToken.findUnique({ where: { tokenHash: sha256(token) } });
  },

  revokeRefreshToken(id: string, replacedByTokenHash?: string) {
    return prisma.refreshToken.update({
      where: { id },
      data: { revokedAt: new Date(), replacedByTokenHash },
    });
  },

  revokeAllRefreshTokensForUser(userId: string) {
    return prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },

  findUserById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },
};
