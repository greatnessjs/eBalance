import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { AddEditTransactionScreen } from '../screens/transactions/AddEditTransactionScreen';
import { SmsReviewScreen } from '../screens/transactions/SmsReviewScreen';
import { SmsPasteScreen } from '../screens/transactions/SmsPasteScreen';
import { ComingSoonScreen } from '../screens/shared/ComingSoonScreen';
import { useAuthStore } from '../store/authStore';
import { useOnboardingStore } from '../store/onboardingStore';
import { useTheme } from '../theme/useTheme';
import { NavigationDarkTheme, NavigationLightTheme } from '../theme/navigationThemes';
import { navigationRef } from './navigationRef';
import { useSmsListener } from '../hooks/useSmsListener';
import { useShareExtensionListener } from '../hooks/useShareExtensionListener';

const RootStack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const theme = useTheme();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hydrated = useAuthStore((s) => s.hydrated);
  const onboardingHydrated = useOnboardingStore((s) => s.hydrated);
  useSmsListener();
  useShareExtensionListener();

  if (!hydrated || !onboardingHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background }}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef} theme={theme.isDark ? NavigationDarkTheme : NavigationLightTheme}>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <RootStack.Screen name="Main" component={MainTabNavigator} />
            <RootStack.Group screenOptions={{ presentation: 'modal' }}>
              <RootStack.Screen name="AddTransaction" component={AddEditTransactionScreen} />
              <RootStack.Screen name="SmsReview" component={SmsReviewScreen} />
              <RootStack.Screen name="SmsPaste" component={SmsPasteScreen} />
              <RootStack.Screen name="ComingSoon" component={ComingSoonScreen} />
            </RootStack.Group>
          </>
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
