import { useEffect } from 'react';
import type { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import { FcmToken } from '../native/fcmToken';
import { useUiStore } from '../store/uiStore';
import { navigate } from '../navigation/navigationRef';

/** Routes a tapped notification to the right screen based on the `type` the
 * backend attaches to its data payload. Reminder pushes carry no `type` and
 * fall through to the default (open the add-expense screen); the weekly
 * digest carries a `type` but has no specific screen to deep-link to, so it
 * just opens the app normally. */
function handleNotificationOpen(message: FirebaseMessagingTypes.RemoteMessage) {
  const data = message.data ?? {};
  switch (data.type) {
    case 'TRANSACTION_CREATED':
      navigate('Main', {
        screen: 'TransactionsTab',
        params: { screen: 'TransactionDetail', params: { transactionId: data.transactionId as string } },
      });
      return;
    case 'BUDGET_THRESHOLD':
      navigate('Main', {
        screen: 'BudgetsTab',
        params: { screen: 'BudgetDetail', params: { budgetId: data.budgetId as string } },
      });
      return;
    case 'SMS_UNRECOGNIZED':
      navigate('SmsReview', { rawSmsId: data.rawSmsId as string, unrecognized: true });
      return;
    case 'WEEKLY_DIGEST':
      return;
    default:
      navigate('AddTransaction', { type: 'EXPENSE' });
  }
}

/** Wires foreground toasts and tap-to-open navigation for push notifications
 * sent by the backend. Mounted once at the app root, alongside
 * useBootstrapAuth. */
export function usePushNotifications() {
  const showToast = useUiStore((s) => s.showToast);

  useEffect(() => {
    const unsubscribeForeground = FcmToken.onMessage((message) => {
      if (message.notification?.body) {
        showToast(message.notification.body, 'info');
      }
    });

    const unsubscribeOpened = FcmToken.onNotificationOpenedApp((message) => {
      handleNotificationOpen(message);
    });

    FcmToken.getInitialNotification().then((message) => {
      if (message) handleNotificationOpen(message);
    });

    return () => {
      unsubscribeForeground();
      unsubscribeOpened();
    };
  }, [showToast]);
}
