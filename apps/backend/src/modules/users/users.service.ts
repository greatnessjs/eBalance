import { ApiError } from "../../lib/apiError";
import { hashPassword, verifyPassword } from "../../lib/password";
import { usersRepository } from "./users.repository";
import type { ChangePasswordInput, UpdateProfileInput } from "./users.schemas";

export const usersService = {
  async updateProfile(userId: string, input: UpdateProfileInput) {
    const user = await usersRepository.updateProfile(userId, input);
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      isEmailVerified: user.isEmailVerified,
    };
  },

  async changePassword(userId: string, input: ChangePasswordInput) {
    const user = await usersRepository.findById(userId);
    if (!user?.passwordHash) {
      throw ApiError.badRequest("This account has no password set");
    }
    const valid = await verifyPassword(user.passwordHash, input.currentPassword);
    if (!valid) {
      throw ApiError.unauthorized("Current password is incorrect");
    }
    const newHash = await hashPassword(input.newPassword);
    await usersRepository.updatePasswordHash(userId, newHash);
  },
};
