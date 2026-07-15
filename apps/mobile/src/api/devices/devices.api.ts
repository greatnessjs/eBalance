import { apiClient } from '../client';
import { endpoints } from '../endpoints';

export type RegisterDeviceInput = {
  token: string;
  platform: 'IOS' | 'ANDROID';
  timezone: string;
};

export const devicesApi = {
  async register(input: RegisterDeviceInput): Promise<void> {
    await apiClient.post(endpoints.devices, input);
  },

  async remove(token: string): Promise<void> {
    await apiClient.delete(endpoints.device(token));
  },
};
