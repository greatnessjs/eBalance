import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutGrid, Receipt, Target, ChartColumn, Settings as SettingsIcon, type LucideIcon } from 'lucide-react-native';
import type { MainTabParamList } from './types';
import { DashboardStackNavigator } from './DashboardStackNavigator';
import { TransactionsStackNavigator } from './TransactionsStackNavigator';
import { BudgetsStackNavigator } from './BudgetsStackNavigator';
import { AnalyticsStackNavigator } from './AnalyticsStackNavigator';
import { SettingsStackNavigator } from './SettingsStackNavigator';
import { useTheme } from '../theme/useTheme';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, LucideIcon> = {
  DashboardTab: LayoutGrid,
  TransactionsTab: Receipt,
  BudgetsTab: Target,
  AnalyticsTab: ChartColumn,
  SettingsTab: SettingsIcon,
};

export function MainTabNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const Icon = TAB_ICONS[route.name];
          return <Icon size={size ?? 22} color={color} strokeWidth={2.2} />;
        },
      })}
    >
      <Tab.Screen name="DashboardTab" component={DashboardStackNavigator} options={{ title: 'Home' }} />
      <Tab.Screen name="TransactionsTab" component={TransactionsStackNavigator} options={{ title: 'Transactions' }} />
      <Tab.Screen name="BudgetsTab" component={BudgetsStackNavigator} options={{ title: 'Budgets' }} />
      <Tab.Screen name="AnalyticsTab" component={AnalyticsStackNavigator} options={{ title: 'Insights' }} />
      <Tab.Screen name="SettingsTab" component={SettingsStackNavigator} options={{ title: 'Settings' }} />
    </Tab.Navigator>
  );
}
