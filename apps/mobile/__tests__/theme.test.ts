import { buildTheme } from '../src/theme';
import { COLOR_ROLE_KEYS } from '../src/theme/colorRoles';
import { lightColors } from '../src/theme/lightTheme';
import { darkColors } from '../src/theme/darkTheme';

describe('theme resolution', () => {
  it('resolves isDark correctly for light and dark', () => {
    expect(buildTheme(false).isDark).toBe(false);
    expect(buildTheme(true).isDark).toBe(true);
  });

  it('every color role exists in both light and dark themes', () => {
    for (const key of COLOR_ROLE_KEYS) {
      expect(lightColors[key]).toBeDefined();
      expect(darkColors[key]).toBeDefined();
    }
  });

  it('uses the brand forest green as primary in both themes', () => {
    expect(lightColors.primary).toBe('#1F6F54');
    expect(darkColors.primary).toBe('#1F6F54');
  });

  it('expense uses a real red distinct from the accent gold in both themes', () => {
    expect(lightColors.expense).not.toBe(lightColors.accent);
    expect(darkColors.expense).not.toBe(darkColors.accent);
  });
});
