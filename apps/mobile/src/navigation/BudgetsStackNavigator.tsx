import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { BudgetsStackParamList } from './types';
import { BudgetListScreen } from '../screens/budgets/BudgetListScreen';
import { BudgetDetailScreen } from '../screens/budgets/BudgetDetailScreen';
import { CreateEditBudgetScreen } from '../screens/budgets/CreateEditBudgetScreen';

const Stack = createNativeStackNavigator<BudgetsStackParamList>();

export function BudgetsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BudgetList" component={BudgetListScreen} />
      <Stack.Screen name="BudgetDetail" component={BudgetDetailScreen} />
      <Stack.Screen name="CreateEditBudget" component={CreateEditBudgetScreen} />
    </Stack.Navigator>
  );
}
