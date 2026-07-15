import React, { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight, Check, MessageSquareText, Sparkles, Target, Activity } from 'lucide-react-native';
import type { AuthStackParamList } from '../../navigation/types';
import { useTheme } from '../../theme/useTheme';
import { palette } from '../../theme/tokens';
import { useOnboardingStore } from '../../store/onboardingStore';
import { Button } from '../../components/ui/Button';
import { OnboardingSlide, type OnboardingSlideData } from './components/OnboardingSlide';
import { Dots } from './components/Dots';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const SLIDES: OnboardingSlideData[] = [
  {
    icon: MessageSquareText,
    gradient: [palette.forestGreen, palette.forestGreenDark],
    title: 'Every transaction, tracked automatically',
    subtitle: 'Log expenses manually or let eBalance detect them straight from your bank SMS alerts.',
  },
  {
    icon: Sparkles,
    gradient: [palette.amberGoldLight, palette.amberGold],
    title: 'AI that categorizes for you',
    subtitle: 'Smart categorization learns from your corrections, so it gets sharper the more you use it.',
  },
  {
    icon: Target,
    gradient: [palette.dangerRedLight, palette.dangerRed],
    title: 'Budgets that keep you honest',
    subtitle: 'Set a monthly limit per category and get alerted before you overspend.',
  },
  {
    icon: Activity,
    gradient: [palette.forestGreenDark, palette.ink],
    title: 'Your financial health, at a glance',
    subtitle: 'One score blends your savings rate and budget discipline — updated with every transaction.',
  },
];

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export function OnboardingScreen({ navigation }: Props) {
  const theme = useTheme();
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);
  const listRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [listHeight, setListHeight] = useState(0);
  const scrollX = useSharedValue(0);
  const isLastSlide = activeIndex === SLIDES.length - 1;

  const handleListLayout = (event: LayoutChangeEvent) => {
    setListHeight(event.nativeEvent.layout.height);
  };

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  const handleMomentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const width = event.nativeEvent.layoutMeasurement.width;
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  const finish = () => {
    completeOnboarding();
    navigation.replace('AuthLanding');
  };

  const handleNext = () => {
    if (isLastSlide) {
      finish();
      return;
    }
    listRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={styles.skipRow}>
        {!isLastSlide ? (
          <Pressable onPress={finish} hitSlop={8}>
            <Text style={{ color: theme.colors.textSecondary, fontWeight: '600' }}>Skip</Text>
          </Pressable>
        ) : (
          <View style={styles.skipSpacer} />
        )}
      </View>

      <View style={styles.list} onLayout={handleListLayout}>
        {listHeight > 0 ? (
          <AnimatedFlatList
            ref={listRef}
            data={SLIDES}
            keyExtractor={(_, index) => `slide-${index}`}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
            onMomentumScrollEnd={handleMomentumScrollEnd}
            renderItem={({ item, index }) => (
              <OnboardingSlide item={item as OnboardingSlideData} index={index} scrollX={scrollX} height={listHeight} />
            )}
          />
        ) : null}
      </View>

      <View style={[styles.footer, { paddingHorizontal: theme.spacing.lg }]}>
        <Dots count={SLIDES.length} scrollX={scrollX} />
        <Button
          label={isLastSlide ? 'Get Started' : 'Next'}
          icon={isLastSlide ? Check : ArrowRight}
          onPress={handleNext}
          style={{ marginTop: 24 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  skipRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 8,
    height: 40,
  },
  skipSpacer: {
    height: 20,
  },
  list: {
    flex: 1,
  },
  footer: {
    paddingTop: 16,
    paddingBottom: 24,
  },
});
