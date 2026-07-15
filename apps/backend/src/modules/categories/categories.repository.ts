import { prisma } from "../../config/prisma";
import type { CreateCategoryInput, UpdateCategoryInput } from "./categories.schemas";

export const categoriesRepository = {
  listForUser(userId: string) {
    return prisma.category.findMany({
      where: { isArchived: false, OR: [{ userId: null }, { userId }] },
      orderBy: [{ isDefault: "desc" }, { name: "asc" }],
    });
  },

  findById(id: string) {
    return prisma.category.findUnique({ where: { id } });
  },

  create(userId: string, input: CreateCategoryInput) {
    return prisma.category.create({
      data: { userId, name: input.name, icon: input.icon, color: input.color, type: input.type },
    });
  },

  update(id: string, input: UpdateCategoryInput) {
    return prisma.category.update({ where: { id }, data: input });
  },

  archive(id: string) {
    return prisma.category.update({ where: { id }, data: { isArchived: true } });
  },
};
