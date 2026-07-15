import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';

interface IconTileProps {
  icon: LucideIcon;
  label: string;
  color?: string;
  onPress: () => void;
}

/** Colored icon tile + label, the quick-action pattern used by OPay,
 * Moniepoint, and PalmPay dashboards instead of plain text buttons. */
export function IconTile({ icon: Icon, label, color, onPress }: IconTileProps) {
  const theme = useTheme();
  const tint = color ?? theme.colors.primary;

  return (
    <Pressable onPress={onPress} style={styles.container} hitSlop={4}>
      {({ pressed }) => (
        <>
          <View
            style={[
              styles.iconWrap,
              {
                backgroundColor: `${tint}1A`,
                borderRadius: theme.radii.lg,
                opacity: pressed ? 0.7 : 1,
                transform: [{ scale: pressed ? 0.96 : 1 }],
              },
            ]}
          >
            <Icon size={24} color={tint} strokeWidth={2.2} />
          </View>
          <Text
            style={[styles.label, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xs }]}
            numberOfLines={1}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 72,
    gap: 6,
  },
  iconWrap: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontWeight: '600',
    textAlign: 'center',
  },
});
