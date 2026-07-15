import { ApiError } from "../../lib/apiError";
import { categoriesRepository } from "./categories.repository";
import type { CreateCategoryInput, UpdateCategoryInput } from "./categories.schemas";

async function assertOwnedCustomCategory(userId: string, categoryId: string) {
  const category = await categoriesRepository.findById(categoryId);
  if (!category) {
    throw ApiError.notFound("Category not found");
  }
  if (category.isDefault || category.userId !== userId) {
    throw ApiError.forbidden("Default categories cannot be modified");
  }
  return category;
}

export const categoriesService = {
  list(userId: string) {
    return categoriesRepository.listForUser(userId);
  },

  create(userId: string, input: CreateCategoryInput) {
    return categoriesRepository.create(userId, input);
  },

  async update(userId: string, categoryId: string, input: UpdateCategoryInput) {
    await assertOwnedCustomCategory(userId, categoryId);
    return categoriesRepository.update(categoryId, input);
  },

  async archive(userId: string, categoryId: string) {
    await assertOwnedCustomCategory(userId, categoryId);
    await categoriesRepository.archive(categoryId);
  },
};
