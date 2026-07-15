import type { User } from "@prisma/client";
import { ApiError } from "../../lib/apiError";
import { hashPassword, verifyPassword } from "../../lib/password";
import {
  generateRefreshToken,
  refreshTokenExpiryDate,
  signAccessToken,
} from "../../lib/jwt";
import { authRepository } from "./auth.repository";
import type { LoginInput, RegisterInput } from "./auth.schemas";

function toAuthUser(user: User) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    phone: user.phone,
    isEmailVerified: user.isEmailVerified,
  };
}

async function issueTokenPair(user: User, context: { userAgent?: string; ipAddress?: string }) {
  const accessToken = signAccessToken({ sub: user.id, email: user.email });
  const refreshToken = generateRefreshToken();
  await authRepository.createRefreshToken({
    userId: user.id,
    token: refreshToken,
    expiresAt: refreshTokenExpiryDate(),
    userAgent: context.userAgent,
    ipAddress: context.ipAddress,
  });
  return { accessToken, refreshToken };
}

export const authService = {
  async register(input: RegisterInput, context: { userAgent?: string; ipAddress?: string }) {
    const existing = await authRepository.findUserByEmail(input.email);
    if (existing) {
      throw ApiError.conflict("An account with this email already exists", "EMAIL_TAKEN");
    }

    const passwordHash = await hashPassword(input.password);
    const user = await authRepository.createUserWithEmailCredential({
      email: input.email,
      fullName: input.fullName,
      passwordHash,
    });

    const tokens = await issueTokenPair(user, context);
    return { user: toAuthUser(user), tokens };
  },

  async login(input: LoginInput, context: { userAgent?: string; ipAddress?: string }) {
    const user = await authRepository.findUserByEmail(input.email);
    if (!user?.passwordHash) {
      throw ApiError.unauthorized("Invalid email or password", "INVALID_CREDENTIALS");
    }

    const valid = await verifyPassword(user.passwordHash, input.password);
    if (!valid) {
      throw ApiError.unauthorized("Invalid email or password", "INVALID_CREDENTIALS");
    }

    const tokens = await issueTokenPair(user, context);
    return { user: toAuthUser(user), tokens };
  },

  async refresh(refreshToken: string, context: { userAgent?: string; ipAddress?: string }) {
    const stored = await authRepository.findRefreshTokenByToken(refreshToken);
    if (!stored) {
      throw ApiError.unauthorized("Invalid refresh token", "INVALID_REFRESH_TOKEN");
    }

    if (stored.revokedAt) {
      // Reuse of a previously-rotated-out token — likely theft. Revoke the whole chain.
      await authRepository.revokeAllRefreshTokensForUser(stored.userId);
      throw ApiError.unauthorized("Refresh token has been revoked", "REFRESH_TOKEN_REUSE");
    }

    if (stored.expiresAt < new Date()) {
      throw ApiError.unauthorized("Refresh token expired", "REFRESH_TOKEN_EXPIRED");
    }

    const user = await authRepository.findUserById(stored.userId);
    if (!user) {
      throw ApiError.unauthorized("User no longer exists", "USER_NOT_FOUND");
    }

    const tokens = await issueTokenPair(user, context);
    await authRepository.revokeRefreshToken(stored.id, undefined);

    return { user: toAuthUser(user), tokens };
  },

  async logout(refreshToken: string) {
    const stored = await authRepository.findRefreshTokenByToken(refreshToken);
    if (stored && !stored.revokedAt) {
      await authRepository.revokeRefreshToken(stored.id);
    }
  },

  async logoutAll(userId: string) {
    await authRepository.revokeAllRefreshTokensForUser(userId);
  },

  async me(userId: string) {
    const user = await authRepository.findUserById(userId);
    if (!user) {
      throw ApiError.notFound("User not found");
    }
    return toAuthUser(user);
  },
};
