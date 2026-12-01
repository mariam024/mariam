export const colors = {
  // ☀️ Light Mode
  light: {
    primary:     '#3977A8',
    primaryText: '#FFFFFF',
    secondary:   '#B9DDEB',
    bg:          '#F8FAFC',
    surface:     '#FFFFFF',
    accent:      '#F7A8B8',
    heading:     '#243B50',
    text:        '#3F5365',
    muted:       '#9299A3',
    border:      '#DFE7EE',
  },

  // 🌙 Dark Mode — Charcoal
  dark: {
    primary:     '#6FA9D6',
    primaryText: '#18191B',
    secondary:   '#B9DDEB',
    bg:          '#18191B',
    surface:     '#242629',
    accent:      '#F7A8B8',
    heading:     '#F5F7FA',
    text:        '#D4D8DE',
    muted:       '#A0A6AF',
    border:      '#393D42',
  },
};

export function applyTheme(mode) {
  const root = document.documentElement;
  Object.entries(colors[mode]).forEach(([k, v]) =>
    root.style.setProperty(`--${k}`, v)
  );
}