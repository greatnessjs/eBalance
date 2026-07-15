import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, interpolate, Extrapolation, type SharedValue } from 'react-native-reanimated';
import { useTheme } from '../../../theme/useTheme';

interface DotsProps {
  count: number;
  scrollX: SharedValue<number>;
}

export function Dots({ count, scrollX }: DotsProps) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, index) => (
        <Dot key={index} index={index} width={width} scrollX={scrollX} color={theme.colors.primary} />
      ))}
    </View>
  );
}

function Dot({
  index,
  width,
  scrollX,
  color,
}: {
  index: number;
  width: number;
  scrollX: SharedValue<number>;
  color: string;
}) {
  const style = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    const dotWidth = interpolate(scrollX.value, inputRange, [8, 24, 8], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0.35, 1, 0.35], Extrapolation.CLAMP);
    return { width: dotWidth, opacity };
  });

  return <Animated.View style={[styles.dot, { backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
});
