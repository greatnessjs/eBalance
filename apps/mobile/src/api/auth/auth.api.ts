import type { AuthResponse, LoginInput, RegisterInput } from '@ebalance/shared';
import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export const authApi = {
  async register(input: RegisterInput): Promise<AuthResponse> {
    const { data } = await apiClient.post(endpoints.auth.register, input);
    return data;
  },

  async login(input: LoginInput): Promise<AuthResponse> {
    const { data } = await apiClient.post(endpoints.auth.login, input);
    return data;
  },

  async logout(refreshToken: string): Promise<void> {
    await apiClient.post(endpoints.auth.logout, { refreshToken });
  },

  async me() {
    const { data } = await apiClient.get(endpoints.auth.me);
    return data.user;
  },
};
