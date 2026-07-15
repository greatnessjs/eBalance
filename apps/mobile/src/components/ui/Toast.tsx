import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInUp,
  FadeOutUp,
  Layout,
} from 'react-native-reanimated';
import { CheckCircle2, Info, XCircle } from 'lucide-react-native';
import { useTheme } from '../../theme/useTheme';
import type { Toast as ToastData } from '../../store/uiStore';

const AUTO_DISMISS_MS = 3200;

const VARIANT_ICON = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
} as const;

interface ToastItemProps {
  toast: ToastData;
  onDismiss: (id: string) => void;
}

export function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const theme = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const accentColor =
    toast.variant === 'success' ? theme.colors.income : toast.variant === 'error' ? theme.colors.expense : theme.colors.accent;
  const Icon = VARIANT_ICON[toast.variant];

  return (
    <Animated.View
      entering={FadeInUp.springify().damping(16)}
      exiting={FadeOutUp.duration(180)}
      layout={Layout}
      style={[
        styles.toast,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radii.md,
          shadowColor: '#000',
        },
      ]}
    >
      <Pressable style={styles.pressable} onPress={() => onDismiss(toast.id)}>
        <View style={[styles.iconWrap, { backgroundColor: `${accentColor}22` }]}>
          <Icon size={18} color={accentColor} strokeWidth={2.5} />
        </View>
        <Text style={[styles.message, { color: theme.colors.textPrimary }]} numberOfLines={3}>
          {toast.message}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    marginHorizontal: 16,
    marginTop: 8,
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
  },
});
