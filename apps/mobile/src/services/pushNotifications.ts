import { FcmToken } from '../native/fcmToken';
import { devicesApi } from '../api/devices/devices.api';

/** Requests permission, fetches the FCM token, and registers it (with the
 * device's IANA timezone) so the backend can schedule expense reminders. */
export async function registerPushDevice(): Promise<void> {
  const permission = await FcmToken.requestPermission();
  if (permission !== 'granted') return;

  const token = await FcmToken.getToken();
  if (!token) return;

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  await devicesApi.register({ token, platform: FcmToken.platform(), timezone }).catch(() => undefined);
}

/** Unregisters the current device's FCM token, e.g. on logout. */
export async function unregisterPushDevice(): Promise<void> {
  const token = await FcmToken.getToken();
  if (!token) return;
  await devicesApi.remove(token).catch(() => undefined);
}
