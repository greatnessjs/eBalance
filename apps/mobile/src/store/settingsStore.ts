import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  currency: string;
  setCurrency: (currency: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      currency: 'NGN',
      setCurrency: (currency) => set({ currency }),
    }),
    {
      name: 'ebalance.settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
