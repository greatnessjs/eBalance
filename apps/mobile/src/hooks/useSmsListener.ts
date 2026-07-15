import { useEffect } from 'react';
import { Platform } from 'react-native';
import { subscribeToSmsReceived } from '../native/smsEventEmitter';
import { SmsModule } from '../native/SmsModule';
import { useSmsPermissionStore } from '../store/smsPermissionStore';
import { useSmsParseMutation } from '../api/transactions/useTransactions';
import { navigate } from '../navigation/navigationRef';
import { useAuthStore } from '../store/authStore';

/**
 * Mounted once, near the app root, while the user is authenticated. Starts
 * the native listener when SMS permission is already granted (e.g. on
 * subsequent app launches — the initial grant flow lives in
 * SmsPermissionSettingsScreen) and forwards every detected bank SMS to the
 * same /sms/ingest endpoint the iOS paste flow uses.
 */
export function useSmsListener() {
  const status = useSmsPermissionStore((s) => s.status);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const parseMutation = useSmsParseMutation();

  useEffect(() => {
    if (Platform.OS !== 'android' || status !== 'granted' || !isAuthenticated) return undefined;

    SmsModule.startListening();

    const subscription = subscribeToSmsReceived((payload) => {
      parseMutation.mutate(
        { rawText: payload.body, sender: payload.sender, receivedAt: new Date(payload.timestampMs).toISOString() },
        {
          onSuccess: (result) => {
            navigate('SmsReview', {
              rawSmsId: result.rawSmsId,
              transactionId: result.transaction?.id,
              unrecognized: result.parseStatus === 'UNRECOGNIZED',
            });
          },
        }
      );
    });

    return () => {
      subscription.remove();
      SmsModule.stopListening();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, isAuthenticated]);
}
