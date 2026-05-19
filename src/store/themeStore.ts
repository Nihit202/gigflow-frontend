import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeState {
  isDark: boolean;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: false,
      toggle: () =>
        set((state) => {
          const next = !state.isDark;
          if (next) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
          return { isDark: next };
        }),
    }),
    { name: 'gigflow-theme' }
  )
);

// Apply on load
const stored = localStorage.getItem('gigflow-theme');
if (stored) {
  try {
    const { state } = JSON.parse(stored) as { state: { isDark: boolean } };
    if (state.isDark) document.documentElement.classList.add('dark');
  } catch {
    // ignore
  }
}
