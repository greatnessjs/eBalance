import { useEffect } from 'react';
import { Linking, Platform } from 'react-native';
import { SharedSmsModule } from '../native/SharedSmsModule';
import { navigate } from '../navigation/navigationRef';

async function handleDeepLink(url: string | null) {
  if (!url || !url.includes('sms-paste')) return;
  const prefillText = await SharedSmsModule.getPendingSmsText();
  if (prefillText) {
    navigate('SmsPaste', { prefillText });
  }
}

/** Wires up the ebalance://sms-paste handoff from SmsShareExtension. iOS only. */
export function useShareExtensionListener() {
  useEffect(() => {
    if (Platform.OS !== 'ios') return undefined;

    Linking.getInitialURL().then(handleDeepLink);
    const subscription = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));

    return () => subscription.remove();
  }, []);
}
