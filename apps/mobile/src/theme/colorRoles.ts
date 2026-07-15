export interface ColorRoles {
  background: string;
  surface: string;
  surfaceAlt: string;
  primary: string;
  primaryPressed: string;
  onPrimary: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  income: string;
  expense: string;
}

/** Every role in this list must exist in both lightTheme and darkTheme. */
export const COLOR_ROLE_KEYS: (keyof ColorRoles)[] = [
  'background',
  'surface',
  'surfaceAlt',
  'primary',
  'primaryPressed',
  'onPrimary',
  'accent',
  'textPrimary',
  'textSecondary',
  'border',
  'income',
  'expense',
];
