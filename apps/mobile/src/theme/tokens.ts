export const palette = {
  forestGreen: '#1F6F54',
  forestGreenDark: '#164F3C',
  amberGold: '#C9971F',
  amberGoldLight: '#E0B24A',
  cream: '#F4EFE6',
  ink: '#1A1A1A',
  white: '#FFFFFF',
  dangerRed: '#C0392B',
  dangerRedLight: '#E0635A',
  neutralGray100: '#F7F5F1',
  neutralGray300: '#D9D4C8',
  neutralGray600: '#6B675F',
  surfaceDarkElevated: '#232323',
  surfaceDarkAlt: '#2C2C2C',
  backgroundDark: '#121212',
  borderDark: '#3A3A3A',
  textSecondaryDark: '#A8A49B',
  incomeDark: '#3DA57F',
  primaryPressedDark: '#2A8265',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const typography = {
  fontFamily: undefined, // use platform default; swap in a custom font later
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};
