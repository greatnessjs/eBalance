import React, { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2, MessageSquareText, Settings2 } from 'lucide-react-native';
import type { SettingsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useSmsPermissionStore } from '../../store/smsPermissionStore';
import { SmsModule } from '../../native/SmsModule';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<SettingsStackParamList, 'SmsPermissionSettings'>;

export function SmsPermissionSettingsScreen({ navigation }: Props) {
  const theme = useTheme();
  const status = useSmsPermissionStore((s) => s.status);
  const setStatus = useSmsPermissionStore((s) => s.setStatus);
  const setRationaleShown = useSmsPermissionStore((s) => s.setRationaleShown);
  const [requesting, setRequesting] = useState(false);
  const toast = useToast();

  const handleEnable = async () => {
    setRationaleShown(true);
    setRequesting(true);
    try {
      const result = await SmsModule.requestPermission();
      setStatus(result);
      if (result === 'granted') {
        await SmsModule.startListening();
        toast.success('SMS auto-detect turned on');
      }
    } finally {
      setRequesting(false);
    }
  };

  const handleDisable = async () => {
    await SmsModule.stopListening();
    setStatus('denied');
    toast.info('SMS auto-detect turned off');
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[styles.container, { padding: theme.spacing.lg }]}>
        <ScreenHeader title="SMS Auto-Detect" onBack={() => navigation.goBack()} />
        <View style={[styles.iconWrap, { backgroundColor: `${theme.colors.primary}1A` }]}>
          <MessageSquareText size={26} color={theme.colors.primary} strokeWidth={2} />
        </View>
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.lg }]}>
          Auto-detect bank transactions
        </Text>
        <Text style={{ color: theme.colors.textSecondary, marginTop: 12, marginBottom: 32 }}>
          We only read messages from your bank to automatically log transactions — we never read personal messages,
          and nothing is sent anywhere except your own eBalance account.
        </Text>

        {status === 'granted' ? (
          <>
            <View style={styles.statusRow}>
              <CheckCircle2 size={18} color={theme.colors.income} strokeWidth={2.4} />
              <Text style={{ color: theme.colors.income, fontWeight: '700' }}>Currently enabled</Text>
            </View>
            <Button label="Turn Off" variant="ghost" onPress={handleDisable} style={{ marginTop: 16 }} />
          </>
        ) : status === 'never_ask_again' ? (
          <>
            <Text style={{ color: theme.colors.expense, marginBottom: 16 }}>
              Permission was permanently denied. Enable it from your phone's Settings app.
            </Text>
            <Button label="Open Settings" icon={Settings2} onPress={() => Linking.openSettings()} />
          </>
        ) : (
          <Button label="Turn On" icon={MessageSquareText} loading={requesting} onPress={handleEnable} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: '700',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
