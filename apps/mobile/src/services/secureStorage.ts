import * as Keychain from 'react-native-keychain';
import { Platform } from 'react-native';
import type { AuthTokens } from '@ebalance/shared';

const SERVICE = 'com.ebalance.auth';
// Shared with the iOS Share Extension so it can read the session token
// without duplicating auth/networking logic in a second binary.
const ACCESS_GROUP = Platform.OS === 'ios' ? 'group.com.ebalance.shared' : undefined;

export const secureStorage = {
  async setTokens(tokens: AuthTokens): Promise<void> {
    await Keychain.setGenericPassword('ebalance_session', JSON.stringify(tokens), {
      service: SERVICE,
      accessGroup: ACCESS_GROUP,
    });
  },

  async getTokens(): Promise<AuthTokens | null> {
    const result = await Keychain.getGenericPassword({ service: SERVICE });
    if (!result) return null;
    try {
      return JSON.parse(result.password) as AuthTokens;
    } catch {
      return null;
    }
  },

  async getToken(): Promise<string | null> {
    const tokens = await this.getTokens();
    return tokens?.accessToken ?? null;
  },

  async clearToken(): Promise<void> {
    await Keychain.resetGenericPassword({ service: SERVICE });
  },
};
