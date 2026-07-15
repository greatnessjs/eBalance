import { create } from 'zustand';
import type { AuthUser } from '@ebalance/shared';

interface AuthState {
  isAuthenticated: boolean;
  hydrated: boolean;
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  setHydrated: (hydrated: boolean) => void;
}

/**
 * Deliberately does NOT store the JWT — that lives in Keychain
 * (services/secureStorage.ts). This store only tracks the derived
 * "am I logged in" boolean plus non-sensitive profile fields, so there is
 * never a second, potentially-stale copy of the session token.
 */
export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  hydrated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logout: () => set({ isAuthenticated: false, user: null }),
  setHydrated: (hydrated) => set({ hydrated }),
}));
