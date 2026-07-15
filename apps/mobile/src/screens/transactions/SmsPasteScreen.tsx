import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MessageSquareText, ScanSearch } from 'lucide-react-native';
import type { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Button } from '../../components/ui/Button';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { useSmsParseMutation } from '../../api/transactions/useTransactions';
import { SharedSmsModule } from '../../native/SharedSmsModule';
import { useToast } from '../../hooks/useToast';

type Props = NativeStackScreenProps<RootStackParamList, 'SmsPaste'>;

/**
 * iOS (and Android fallback) entry point: paste the text of a bank SMS in
 * directly. Posts to the same /sms/ingest endpoint the Android native
 * listener uses, so parsing logic is identical regardless of source.
 * Also the landing point for the iOS Share Extension — when opened via the
 * ebalance://sms-paste deep link it prefills from the App Group handoff
 * (see native/SharedSmsModule) rather than requiring a manual paste.
 */
export function SmsPasteScreen({ navigation, route }: Props) {
  const theme = useTheme();
  const [text, setText] = useState(route.params?.prefillText ?? '');
  const parseMutation = useSmsParseMutation();
  const toast = useToast();

  useEffect(() => {
    if (route.params?.prefillText) {
      SharedSmsModule.clearPendingSmsText();
    }
  }, [route.params?.prefillText]);

  const handleParse = () => {
    parseMutation.mutate(
      { rawText: text, receivedAt: new Date().toISOString() },
      {
        onSuccess: (result) => {
          if (result.parseStatus === 'UNRECOGNIZED') {
            toast.info("We couldn't auto-detect this message — fill in the details manually.");
          } else {
            toast.success('Transaction detected!');
          }
          navigation.replace('SmsReview', {
            rawSmsId: result.rawSmsId,
            transactionId: result.transaction?.id,
            unrecognized: result.parseStatus === 'UNRECOGNIZED',
          });
        },
        onError: () => toast.error('Something went wrong parsing that message. Please try again.'),
      }
    );
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={[styles.container, { padding: theme.spacing.lg }]}>
        <ScreenHeader variant="close" onBack={() => navigation.goBack()} />
        <View style={[styles.iconWrap, { backgroundColor: `${theme.colors.primary}1A` }]}>
          <MessageSquareText size={26} color={theme.colors.primary} strokeWidth={2} />
        </View>
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.lg }]}>
          Paste bank SMS
        </Text>
        <Text style={{ color: theme.colors.textSecondary, marginBottom: 16 }}>
          Copy the alert text from your bank's SMS and paste it below — we'll extract the details automatically.
        </Text>
        <TextInput
          multiline
          value={text}
          onChangeText={setText}
          placeholder="Paste the SMS text here…"
          placeholderTextColor={theme.colors.textSecondary}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface,
              color: theme.colors.textPrimary,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.md,
            },
          ]}
        />
        <Button
          label="Detect Transaction"
          icon={ScanSearch}
          loading={parseMutation.isPending}
          disabled={!text.trim()}
          onPress={handleParse}
        />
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
    marginBottom: 8,
  },
  input: {
    minHeight: 140,
    borderWidth: 1,
    padding: 12,
    marginBottom: 16,
    textAlignVertical: 'top',
  },
});
