import { NativeModules, Platform } from 'react-native';

interface SharedSmsModuleInterface {
  getPendingSmsText(): Promise<string | null>;
  clearPendingSmsText(): void;
}

const NativeSharedSmsModule = NativeModules.SharedSmsModule as SharedSmsModuleInterface | undefined;

/** JS wrapper around the iOS Share Extension's App Group handoff. No-op on Android. */
export const SharedSmsModule = {
  async getPendingSmsText(): Promise<string | null> {
    if (Platform.OS !== 'ios' || !NativeSharedSmsModule) return null;
    return NativeSharedSmsModule.getPendingSmsText();
  },

  clearPendingSmsText(): void {
    if (Platform.OS !== 'ios' || !NativeSharedSmsModule) return;
    NativeSharedSmsModule.clearPendingSmsText();
  },
};
