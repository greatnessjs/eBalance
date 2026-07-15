import { useMutation } from '@tanstack/react-query';
import type { LoginInput, RegisterInput } from '@ebalance/shared';
import { authApi } from './auth.api';
import { secureStorage } from '../../services/secureStorage';
import { registerPushDevice, unregisterPushDevice } from '../../services/pushNotifications';
import { useAuthStore } from '../../store/authStore';

export function useLoginMutation() {
  const login = useAuthStore((s) => s.login);
  return useMutation({
    mutationFn: (input: LoginInput) => authApi.login(input),
    onSuccess: async (data) => {
      await secureStorage.setTokens(data.tokens);
      login(data.user);
      void registerPushDevice();
    },
  });
}

export function useRegisterMutation() {
  const login = useAuthStore((s) => s.login);
  return useMutation({
    mutationFn: (input: RegisterInput) => authApi.register(input),
    onSuccess: async (data) => {
      await secureStorage.setTokens(data.tokens);
      login(data.user);
      void registerPushDevice();
    },
  });
}

export function useLogoutMutation() {
  const logout = useAuthStore((s) => s.logout);
  return useMutation({
    mutationFn: async () => {
      await unregisterPushDevice();
      const tokens = await secureStorage.getTokens();
      if (tokens?.refreshToken) {
        await authApi.logout(tokens.refreshToken).catch(() => undefined);
      }
    },
    onSettled: async () => {
      await secureStorage.clearToken();
      logout();
    },
  });
}
