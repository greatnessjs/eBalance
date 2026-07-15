import { DarkTheme, DefaultTheme, type Theme as NavigationTheme } from '@react-navigation/native';
import { lightColors } from './lightTheme';
import { darkColors } from './darkTheme';

export const NavigationLightTheme: NavigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: lightColors.background,
    card: lightColors.surface,
    primary: lightColors.primary,
    text: lightColors.textPrimary,
    border: lightColors.border,
  },
};

export const NavigationDarkTheme: NavigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: darkColors.background,
    card: darkColors.surface,
    primary: darkColors.primary,
    text: darkColors.textPrimary,
    border: darkColors.border,
  },
};
