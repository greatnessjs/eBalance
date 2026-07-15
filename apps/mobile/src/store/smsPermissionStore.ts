import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type SmsPermissionStatus = 'not_asked' | 'granted' | 'denied' | 'never_ask_again';

interface SmsPermissionState {
  status: SmsPermissionStatus;
  rationaleShown: boolean;
  setStatus: (status: SmsPermissionStatus) => void;
  setRationaleShown: (shown: boolean) => void;
}

export const useSmsPermissionStore = create<SmsPermissionState>()(
  persist(
    (set) => ({
      status: 'not_asked',
      rationaleShown: false,
      setStatus: (status) => set({ status }),
      setRationaleShown: (rationaleShown) => set({ rationaleShown }),
    }),
    {
      name: 'ebalance.smsPermission',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
