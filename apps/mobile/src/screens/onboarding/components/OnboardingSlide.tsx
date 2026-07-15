import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, interpolate, Extrapolation, type SharedValue } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '../../../theme/useTheme';

export interface OnboardingSlideData {
  icon: LucideIcon;
  gradient: [string, string];
  title: string;
  subtitle: string;
}

interface OnboardingSlideProps {
  item: OnboardingSlideData;
  index: number;
  scrollX: SharedValue<number>;
  height: number;
}

const BADGE_SIZE = 168;

export function OnboardingSlide({ item, index, scrollX, height }: OnboardingSlideProps) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const Icon = item.icon;
  const gradientId = `onboarding-slide-gradient-${index}`;

  const badgeStyle = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    const scale = interpolate(scrollX.value, inputRange, [0.7, 1, 0.7], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0, 1, 0], Extrapolation.CLAMP);
    return { opacity, transform: [{ scale }] };
  });

  const textStyle = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    const translateY = interpolate(scrollX.value, inputRange, [22, 0, 22], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0, 1, 0], Extrapolation.CLAMP);
    return { opacity, transform: [{ translateY }] };
  });

  return (
    <View style={[styles.slide, { width, height }]}>
      <Animated.View style={[styles.badgeWrap, badgeStyle]}>
        <Svg width={BADGE_SIZE} height={BADGE_SIZE}>
          <Defs>
            <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={item.gradient[0]} stopOpacity={1} />
              <Stop offset="100%" stopColor={item.gradient[1]} stopOpacity={1} />
            </LinearGradient>
          </Defs>
          <Circle cx={BADGE_SIZE / 2} cy={BADGE_SIZE / 2} r={BADGE_SIZE / 2} fill={`url(#${gradientId})`} />
          <Circle cx={BADGE_SIZE * 0.82} cy={BADGE_SIZE * 0.24} r={26} fill="#FFFFFF" opacity={0.1} />
          <Circle cx={BADGE_SIZE * 0.18} cy={BADGE_SIZE * 0.78} r={20} fill="#000000" opacity={0.08} />
        </Svg>
        <View style={styles.iconOverlay}>
          <Icon size={56} color="#FFFFFF" strokeWidth={1.8} />
        </View>
      </Animated.View>

      <Animated.View style={textStyle}>
        <Text style={[styles.title, { color: theme.colors.textPrimary, fontSize: theme.typography.sizes.xl }]}>
          {item.title}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary, fontSize: theme.typography.sizes.md }]}>
          {item.subtitle}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 36,
    paddingBottom: 48,
  },
  badgeWrap: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    marginBottom: 44,
  },
  iconOverlay: {
    position: 'absolute',
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
});
