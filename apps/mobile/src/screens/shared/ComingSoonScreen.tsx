import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Sparkles } from 'lucide-react-native';
import type { RootStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { ScreenHeader } from '../../components/ui/ScreenHeader';

type Props = NativeStackScreenProps<RootStackParamList, 'ComingSoon'>;

export function ComingSoonScreen({ route, navigation }: Props) {
  const theme = useTheme();
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ padding: theme.spacing.lg }}>
        <ScreenHeader variant="close" onBack={() => navigation.goBack()} />
      </View>
      <View style={styles.container}>
        <View style={[styles.iconWrap, { backgroundColor: `${theme.colors.accent}22` }]}>
          <Sparkles size={32} color={theme.colors.accent} strokeWidth={1.8} />
        </View>
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
          {route.params.featureName}
        </Text>
        <Text style={{ color: theme.colors.textSecondary, marginTop: 8, textAlign: 'center', paddingHorizontal: 32 }}>
          This is coming soon to eBalance. We're working on it!
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -60,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontWeight: '700',
  },
});
