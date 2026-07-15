import { lightColors } from './lightTheme';
import { darkColors } from './darkTheme';
import { radii, spacing, typography } from './tokens';
import type { ColorRoles } from './colorRoles';

export interface Theme {
  colors: ColorRoles;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
  isDark: boolean;
}

export function buildTheme(isDark: boolean): Theme {
  return {
    colors: isDark ? darkColors : lightColors,
    spacing,
    radii,
    typography,
    isDark,
  };
}

export * from './colorRoles';
export * from './tokens';
