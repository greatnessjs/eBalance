import type { NavigatorScreenParams } from '@react-navigation/native';
import type { TransactionType } from '@ebalance/shared';

export type AuthStackParamList = {
  Onboarding: undefined;
  AuthLanding: undefined;
  Login: undefined;
  Signup: undefined;
};

export type DashboardStackParamList = {
  Dashboard: undefined;
};

export type TransactionsStackParamList = {
  TransactionList: undefined;
  TransactionDetail: { transactionId: string };
};

export type BudgetsStackParamList = {
  BudgetList: undefined;
  BudgetDetail: { budgetId: string };
  CreateEditBudget: { categoryId?: string };
};

export type AnalyticsStackParamList = {
  Analytics: undefined;
};

export type SettingsStackParamList = {
  Settings: undefined;
  CurrencySetting: undefined;
  SmsPermissionSettings: undefined;
};

export type MainTabParamList = {
  DashboardTab: NavigatorScreenParams<DashboardStackParamList>;
  TransactionsTab: NavigatorScreenParams<TransactionsStackParamList>;
  BudgetsTab: NavigatorScreenParams<BudgetsStackParamList>;
  AnalyticsTab: NavigatorScreenParams<AnalyticsStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  AddTransaction: { type: TransactionType };
  SmsReview: { rawSmsId: string; transactionId?: string; unrecognized?: boolean };
  SmsPaste: { prefillText?: string } | undefined;
  ComingSoon: { featureName: string };
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
