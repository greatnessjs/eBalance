import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { Button } from '../../components/ui/Button';
import { GoogleIcon } from '../../components/icons/GoogleIcon';
import { AppleIcon } from '../../components/icons/AppleIcon';

type Props = NativeStackScreenProps<AuthStackParamList, 'AuthLanding'>;

export function AuthLandingScreen({ navigation }: Props) {
  const theme = useTheme();
  const drift = useSharedValue(0);

  React.useEffect(() => {
    drift.value = withRepeat(withTiming(1, { duration: 5200, easing: Easing.inOut(Easing.sin) }), -1, true);
  }, [drift]);

  const blobStyleA = useAnimatedStyle(() => ({
    transform: [{ translateY: drift.value * -14 }, { translateX: drift.value * 8 }],
  }));
  const blobStyleB = useAnimatedStyle(() => ({
    transform: [{ translateY: drift.value * 12 }, { translateX: drift.value * -10 }],
  }));

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Animated.View style={[styles.blobWrap, styles.blobTopRight, blobStyleA]}>
          <Svg width={260} height={260}>
            <Defs>
              <LinearGradient id="blobA" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor={theme.colors.primary} stopOpacity={0.22} />
                <Stop offset="100%" stopColor={theme.colors.primary} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            <Circle cx={130} cy={130} r={130} fill="url(#blobA)" />
          </Svg>
        </Animated.View>
        <Animated.View style={[styles.blobWrap, styles.blobBottomLeft, blobStyleB]}>
          <Svg width={220} height={220}>
            <Defs>
              <LinearGradient id="blobB" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor={theme.colors.accent} stopOpacity={0.2} />
                <Stop offset="100%" stopColor={theme.colors.accent} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            <Circle cx={110} cy={110} r={110} fill="url(#blobB)" />
          </Svg>
        </Animated.View>
      </View>

      <View style={[styles.container, { padding: theme.spacing.lg }]}>
        <Animated.View entering={FadeInDown.duration(600)} style={styles.hero}>
          <View
            style={[
              styles.logoWrap,
              { backgroundColor: theme.colors.surface, borderRadius: theme.radii.xl, shadowColor: theme.colors.primary },
            ]}
          >
            <Image
              source={require('../../assets/images/ebalance_icon_512.png')}
              style={[styles.logo, { borderRadius: theme.radii.lg }]}
              resizeMode="cover"
            />
          </View>
          <Text style={[styles.title, { color: theme.colors.primary, fontSize: theme.typography.sizes.xxl }]}>
            eBalance
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary, fontSize: theme.typography.sizes.md }]}>
            Your AI-powered financial coach
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(150).duration(600)} style={styles.actions}>
          <Button label="Log In" onPress={() => navigation.navigate('Login')} />
          <Button
            label="Create Account"
            variant="ghost"
            onPress={() => navigation.navigate('Signup')}
            style={{ marginTop: 12 }}
          />

          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
            <Text style={[styles.dividerLabel, { color: theme.colors.textSecondary }]}>or continue with</Text>
            <View style={[styles.dividerLine, { backgroundColor: theme.colors.border }]} />
          </View>

          <View style={styles.socialRow}>
            <Button label="Google" icon={GoogleIcon} variant="secondary" disabled onPress={() => undefined} style={styles.socialButton} />
            <Button label="Apple" icon={AppleIcon} variant="secondary" disabled onPress={() => undefined} style={styles.socialButton} />
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  blobWrap: {
    position: 'absolute',
  },
  blobTopRight: {
    top: -60,
    right: -60,
  },
  blobBottomLeft: {
    bottom: 40,
    left: -70,
  },
  hero: {
    marginTop: 72,
    alignItems: 'center',
  },
  logoWrap: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 6,
  },
  logo: {
    width: 76,
    height: 76,
  },
  title: {
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
  },
  actions: {
    marginBottom: 40,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 20,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialButton: {
    flex: 1,
  },
});
