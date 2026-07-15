import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const aiApi = {
  async categorizeFeedback(input: {
    transactionId: string;
    suggestedCategoryId: string | null;
    correctedCategoryId: string;
  }) {
    await apiClient.post(endpoints.aiCategorizeFeedback, input);
  },
};
