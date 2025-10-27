/**
 * 主题状态管理
 * 
 * 职责：
 * - 管理应用主题（亮色/暗色）
 * - 持久化主题设置
 */

import { create } from 'zustand';

type Theme = 'corporate' | 'business';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const THEME_STORAGE_KEY = 'app_theme';

/**
 * 主题状态存储
 */
export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: (localStorage.getItem(THEME_STORAGE_KEY) as Theme) || 'corporate',
  
  /**
   * 设置主题
   */
  setTheme: (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    set({ theme });
  },
  
  /**
   * 切换主题
   */
  toggleTheme: () => {
    const currentTheme = get().theme;
    const newTheme: Theme = currentTheme === 'corporate' ? 'business' : 'corporate';
    get().setTheme(newTheme);
  },
}));

// 初始化主题
const initialTheme = (localStorage.getItem(THEME_STORAGE_KEY) as Theme) || 'corporate';
document.documentElement.setAttribute('data-theme', initialTheme);

