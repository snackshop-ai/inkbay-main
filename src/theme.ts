export const APP_THEME_STORAGE_KEY = 'inkbay_theme';

export const APP_THEMES = [
  {
    id: 'ink-wash',
    name: 'Thủy Mặc Cổ Thư',
    description: 'Giấy xuyến chỉ, mực đen và đỏ chu sa',
  },
  {
    id: 'autumn-peach',
    name: 'Hồng Trần Cổ Phong',
    description: 'Thu hồng ấm áp',
  },
  {
    id: 'mediterranean-sun',
    name: 'Địa Trung Hải Nắng Ấm',
    description: 'Kem ngà, xanh lam và vàng đồng',
  },
  {
    id: 'bamboo-ink',
    name: 'Mặc Trúc Thanh Phong',
    description: 'Giấy ngà, mực đen và xanh trúc',
  },
] as const;

export type AppTheme = (typeof APP_THEMES)[number]['id'];

export const DEFAULT_APP_THEME: AppTheme = 'ink-wash';

export function isAppTheme(value: string | null): value is AppTheme {
  return APP_THEMES.some((theme) => theme.id === value);
}

export function readAppTheme(): AppTheme {
  const savedTheme = localStorage.getItem(APP_THEME_STORAGE_KEY);
  if (savedTheme === 'xianxia-dark') {
    localStorage.setItem(APP_THEME_STORAGE_KEY, 'autumn-peach');
    return 'autumn-peach';
  }
  if (savedTheme === 'cyber-ink') {
    localStorage.setItem(APP_THEME_STORAGE_KEY, 'mediterranean-sun');
    return 'mediterranean-sun';
  }
  if (savedTheme === 'minimal-light') {
    localStorage.setItem(APP_THEME_STORAGE_KEY, 'bamboo-ink');
    return 'bamboo-ink';
  }
  return isAppTheme(savedTheme) ? savedTheme : DEFAULT_APP_THEME;
}

export function applyAppTheme(theme: AppTheme): void {
  document.documentElement.dataset.theme = theme;
}
