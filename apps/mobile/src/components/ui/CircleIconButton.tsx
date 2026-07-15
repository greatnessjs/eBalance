import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';

interface CircleIconButtonProps {
  icon: LucideIcon;
  onPress: () => void;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** Circular icon button used for back/close navigation instead of the
 * default native header bar — keeps chrome minimal and consistent with
 * the rest of the app's icon language. */
export function CircleIconButton({ icon: Icon, onPress, size = 40, style }: CircleIconButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: theme.colors.surfaceAlt,
          opacity: pressed ? 0.7 : 1,
        },
        style,
      ]}
    >
      <Icon size={size * 0.5} color={theme.colors.textPrimary} strokeWidth={2.2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
