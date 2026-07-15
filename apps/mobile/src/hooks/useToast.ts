import { useUiStore } from '../store/uiStore';

export function useToast() {
  const showToast = useUiStore((s) => s.showToast);
  return {
    success: (message: string) => showToast(message, 'success'),
    error: (message: string) => showToast(message, 'error'),
    info: (message: string) => showToast(message, 'info'),
  };
}
