import { prisma } from "../../config/prisma";

export const usersRepository = {
  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  updateProfile(id: string, data: { fullName?: string; phone?: string }) {
    return prisma.user.update({ where: { id }, data });
  },

  updateTimezone(id: string, timezone: string) {
    return prisma.user.update({ where: { id }, data: { timezone } });
  },

  updatePasswordHash(id: string, passwordHash: string) {
    return prisma.$transaction([
      prisma.user.update({ where: { id }, data: { passwordHash } }),
      prisma.authCredential.updateMany({
        where: { userId: id, provider: "EMAIL" },
        data: { secret: passwordHash },
      }),
    ]);
  },
};
