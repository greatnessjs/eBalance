import { NativeModules, PermissionsAndroid, Platform } from 'react-native';
import type { SmsPermissionResult, SmsReceiverModuleInterface } from './SmsModule.types';

const NativeSmsReceiverModule = NativeModules.SmsReceiverModule as SmsReceiverModuleInterface | undefined;

/**
 * Thin wrapper so callers never touch NativeModules or Platform checks
 * directly. Every method is a no-op on iOS, where SMS reading isn't
 * possible at all — the paste/Share Extension flow is the iOS equivalent.
 */
export const SmsModule = {
  isSupported(): boolean {
    return Platform.OS === 'android' && NativeSmsReceiverModule != null;
  },

  async checkPermission(): Promise<boolean> {
    if (Platform.OS !== 'android') return false;
    return PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.RECEIVE_SMS);
  },

  async requestPermission(): Promise<SmsPermissionResult> {
    if (Platform.OS !== 'android') return 'denied';

    const results = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
      PermissionsAndroid.PERMISSIONS.READ_SMS,
    ]);

    const receiveResult = results[PermissionsAndroid.PERMISSIONS.RECEIVE_SMS];
    if (receiveResult === PermissionsAndroid.RESULTS.GRANTED) return 'granted';
    if (receiveResult === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) return 'never_ask_again';
    return 'denied';
  },

  async startListening(): Promise<void> {
    if (!this.isSupported()) return;
    await NativeSmsReceiverModule?.startListening();
  },

  async stopListening(): Promise<void> {
    if (!this.isSupported()) return;
    await NativeSmsReceiverModule?.stopListening();
  },

  async getInitialSms() {
    if (!this.isSupported()) return null;
    return (await NativeSmsReceiverModule?.getInitialSms()) ?? null;
  },
};
