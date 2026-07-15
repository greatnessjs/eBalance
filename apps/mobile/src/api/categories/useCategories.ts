import { useQuery } from '@tanstack/react-query';
import type { Category } from '@ebalance/shared';
import { categoriesApi } from './categories.api';

export function useCategoriesQuery() {
  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: categoriesApi.list,
    staleTime: 5 * 60_000,
  });
}
