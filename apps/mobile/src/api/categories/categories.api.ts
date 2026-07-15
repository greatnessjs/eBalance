import type { Category } from '@ebalance/shared';
import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const categoriesApi = {
  async list(): Promise<Category[]> {
    const { data } = await apiClient.get(endpoints.categories);
    return data.categories;
  },
};
