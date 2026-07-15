import { DeviceEventEmitter, NativeEventEmitter, NativeModules, Platform } from 'react-native';
import type { BankSmsPayload } from './SmsModule.types';

const EVENT_NAME = 'EBALANCE_SMS_RECEIVED';

/**
 * Android's TurboModules/old-arch bridge both support DeviceEventEmitter for
 * events raised via RCTDeviceEventEmitter, which is what the native module
 * uses (see SmsBroadcastReceiver.kt). NativeEventEmitter is only needed if
 * the native module extends its own emitter target directly.
 */
export function subscribeToSmsReceived(handler: (payload: BankSmsPayload) => void) {
  if (Platform.OS !== 'android') {
    return { remove: () => undefined };
  }

  const emitter = NativeModules.SmsReceiverModule
    ? new NativeEventEmitter(NativeModules.SmsReceiverModule)
    : null;

  const subscription = emitter
    ? emitter.addListener(EVENT_NAME, handler)
    : DeviceEventEmitter.addListener(EVENT_NAME, handler);

  return subscription;
}
