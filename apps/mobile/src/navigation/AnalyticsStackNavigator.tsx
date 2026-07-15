import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AnalyticsStackParamList } from './types';
import { AnalyticsScreen } from '../screens/analytics/AnalyticsScreen';

const Stack = createNativeStackNavigator<AnalyticsStackParamList>();

export function AnalyticsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Analytics" component={AnalyticsScreen} />
    </Stack.Navigator>
  );
}
