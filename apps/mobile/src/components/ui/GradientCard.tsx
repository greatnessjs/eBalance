import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../../theme/useTheme';

interface GradientCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  colors?: [string, string];
}

/**
 * Fintech-style hero card: SVG gradient fill + soft decorative circles
 * layered behind the content, rather than a flat color block. Built on
 * react-native-svg (already a proven dependency) instead of adding
 * react-native-linear-gradient, to avoid another native-linking surface.
 */
export function GradientCard({ children, style, colors }: GradientCardProps) {
  const theme = useTheme();
  const [from, to] = colors ?? [theme.colors.primary, theme.colors.primaryPressed];

  return (
    <View style={[styles.container, { borderRadius: theme.radii.xl }, style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          <LinearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={from} stopOpacity={1} />
            <Stop offset="100%" stopColor={to} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#cardGradient)" rx={theme.radii.xl} />
        <Circle cx="88%" cy="8%" r={70} fill="#FFFFFF" opacity={0.06} />
        <Circle cx="98%" cy="55%" r={44} fill="#FFFFFF" opacity={0.05} />
        <Circle cx="10%" cy="95%" r={90} fill="#000000" opacity={0.05} />
      </Svg>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  content: {
    padding: 20,
  },
});
