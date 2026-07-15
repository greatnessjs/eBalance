import { useColorScheme } from 'react-native';
import { useThemeStore } from '../store/themeStore';
import { buildTheme, type Theme } from './index';

export function useTheme(): Theme & { toggleTheme: () => void } {
  const systemScheme = useColorScheme();
  const themeMode = useThemeStore((s) => s.themeMode);
  const setThemeMode = useThemeStore((s) => s.setThemeMode);

  const isDark = themeMode === 'system' ? systemScheme === 'dark' : themeMode === 'dark';
  const theme = buildTheme(isDark);

  return {
    ...theme,
    toggleTheme: () => setThemeMode(isDark ? 'light' : 'dark'),
  };
}
