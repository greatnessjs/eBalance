import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { SettingsStackParamList } from './types';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { CurrencySettingScreen } from '../screens/settings/CurrencySettingScreen';
import { SmsPermissionSettingsScreen } from '../screens/settings/SmsPermissionSettingsScreen';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export function SettingsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="CurrencySetting" component={CurrencySettingScreen} />
      <Stack.Screen name="SmsPermissionSettings" component={SmsPermissionSettingsScreen} />
    </Stack.Navigator>
  );
}
