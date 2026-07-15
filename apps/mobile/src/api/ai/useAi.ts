import { useMutation } from '@tanstack/react-query';
import { aiApi } from './ai.api';

export function useAiFeedbackMutation() {
  return useMutation({
    mutationFn: aiApi.categorizeFeedback,
  });
}
