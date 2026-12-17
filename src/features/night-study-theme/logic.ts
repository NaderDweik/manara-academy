// Night study theme: follow the device until the student picks, then remember the choice. Pure functions only.

export type Theme = 'night' | 'day';

/** The student's saved choice, or null while the site follows the device. */
export function parseStored(raw: unknown): Theme | null {
  return raw === 'night' || raw === 'day' ? raw : null;
}

/** The theme to show: the saved choice wins, otherwise the device's dark mode decides. */
export function resolveTheme(stored: Theme | null, systemPrefersDark: boolean): Theme {
  return stored ?? (systemPrefersDark ? 'night' : 'day');
}

export function toggled(current: Theme): Theme {
  return current === 'night' ? 'day' : 'night';
}
