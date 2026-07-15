import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, X } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';
import { CircleIconButton } from './CircleIconButton';

interface ScreenHeaderProps {
  title?: string;
  onBack?: () => void;
  variant?: 'back' | 'close';
  right?: React.ReactNode;
}

/** Standard in-content header row for screens reached via navigation (as
 * opposed to tab roots, which have no header at all). Replaces the native
 * stack header everywhere so chrome stays consistent with the rest of the
 * app's design language. */
export function ScreenHeader({ title, onBack, variant = 'back', right }: ScreenHeaderProps) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      {onBack ? <CircleIconButton icon={variant === 'close' ? X : ArrowLeft} onPress={onBack} /> : <View style={styles.spacer} />}
      {title ? (
        <Text style={[styles.title, { color: theme.colors.textPrimary }]} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View style={{ flex: 1 }} />
      )}
      {right ?? <View style={styles.spacer} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  spacer: {
    width: 40,
    height: 40,
  },
  title: {
    flex: 1,
    fontWeight: '700',
    fontSize: 17,
  },
});
