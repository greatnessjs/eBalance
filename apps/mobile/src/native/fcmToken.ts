import { PermissionsAndroid, Platform } from 'react-native';
import messaging, {
  AuthorizationStatus,
  type FirebaseMessagingTypes,
} from '@react-native-firebase/messaging';

export type PushPermissionResult = 'granted' | 'denied';

/**
 * Thin wrapper so callers never touch the @react-native-firebase/messaging
 * API directly, mirroring the shape of native/SmsModule.ts.
 */
export const FcmToken = {
  async requestPermission(): Promise<PushPermissionResult> {
    // messaging().requestPermission() only drives the iOS authorization
    // prompt — it does not request Android 13+'s POST_NOTIFICATIONS runtime
    // permission, which must be requested separately or notifications are
    // silently enqueued by FCM but never posted to the tray.
    if (Platform.OS === 'android') {
      const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
      if (result !== PermissionsAndroid.RESULTS.GRANTED) return 'denied';
      return 'granted';
    }

    const status = await messaging().requestPermission();
    const granted =
      status === AuthorizationStatus.AUTHORIZED || status === AuthorizationStatus.PROVISIONAL;
    return granted ? 'granted' : 'denied';
  },

  async getToken(): Promise<string | null> {
    try {
      return await messaging().getToken();
    } catch {
      return null;
    }
  },

  onTokenRefresh(cb: (token: string) => void): () => void {
    return messaging().onTokenRefresh(cb);
  },

  onMessage(cb: (message: FirebaseMessagingTypes.RemoteMessage) => void): () => void {
    return messaging().onMessage(cb);
  },

  onNotificationOpenedApp(cb: (message: FirebaseMessagingTypes.RemoteMessage) => void): () => void {
    return messaging().onNotificationOpenedApp(cb);
  },

  getInitialNotification(): Promise<FirebaseMessagingTypes.RemoteMessage | null> {
    return messaging().getInitialNotification();
  },

  platform(): 'IOS' | 'ANDROID' {
    return Platform.OS === 'ios' ? 'IOS' : 'ANDROID';
  },
};
