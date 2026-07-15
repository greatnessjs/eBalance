import { useEffect } from 'react';
import { secureStorage } from '../services/secureStorage';
import { registerPushDevice } from '../services/pushNotifications';
import { authApi } from '../api/auth/auth.api';
import { useAuthStore } from '../store/authStore';

/** Restores session state on cold start by checking Keychain for a token
 * and, if present, fetching the current profile — Zustand's authStore
 * never persists the JWT itself, so this is the only source of truth. */
export function useBootstrapAuth() {
  const login = useAuthStore((s) => s.login);
  const setHydrated = useAuthStore((s) => s.setHydrated);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const token = await secureStorage.getToken();
      if (token) {
        try {
          const user = await authApi.me();
          if (!cancelled) login(user);
          void registerPushDevice();
        } catch {
          await secureStorage.clearToken();
        }
      }
      if (!cancelled) setHydrated(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [login, setHydrated]);
}
