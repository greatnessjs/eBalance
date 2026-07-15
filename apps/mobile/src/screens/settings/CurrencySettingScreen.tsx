import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check } from 'lucide-react-native';
import type { SettingsStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { useSettingsStore } from '../../store/settingsStore';
import { useToast } from '../../hooks/useToast';
import { ScreenHeader } from '../../components/ui/ScreenHeader';

type Props = NativeStackScreenProps<SettingsStackParamList, 'CurrencySetting'>;

const CURRENCIES = [
  { code: 'NGN', name: 'Nigerian Naira' },
  { code: 'USD', name: 'US Dollar' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'EUR', name: 'Euro' },
];

export function CurrencySettingScreen({ navigation }: Props) {
  const theme = useTheme();
  const currency = useSettingsStore((s) => s.currency);
  const setCurrency = useSettingsStore((s) => s.setCurrency);
  const toast = useToast();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <FlatList
        contentContainerStyle={{ padding: theme.spacing.lg }}
        ListHeaderComponent={<ScreenHeader title="Currency" onBack={() => navigation.goBack()} />}
        data={CURRENCIES}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => {
          const selected = item.code === currency;
          return (
            <Pressable
              onPress={() => {
                setCurrency(item.code);
                toast.success(`Currency set to ${item.code}`);
              }}
              style={[styles.row, { backgroundColor: theme.colors.surface, borderRadius: theme.radii.md }]}
            >
              <View>
                <Text style={{ color: theme.colors.textPrimary, fontWeight: '700' }}>{item.code}</Text>
                <Text style={{ color: theme.colors.textSecondary, fontSize: 12, marginTop: 2 }}>{item.name}</Text>
              </View>
              {selected ? <Check size={20} color={theme.colors.primary} strokeWidth={2.6} /> : null}
            </Pressable>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
});
