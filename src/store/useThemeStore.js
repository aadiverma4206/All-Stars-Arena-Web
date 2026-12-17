import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { STORAGE_KEYS, safeGetJSON, safeRemoveItem, zustandSafeStorage } from '../utils/storage';

const getSystemTheme = () => {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
};

const getInitialThemeState = () => {
  if (typeof window === 'undefined') {
    return { theme: 'dark', hasManualPreference: false };
  }

  const parsed = safeGetJSON(STORAGE_KEYS.THEME_PREFERENCE);
  const savedTheme = parsed?.state?.theme;
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return {
      theme: savedTheme,
      hasManualPreference: Boolean(parsed?.state?.hasManualPreference ?? true),
    };
  }

  return {
    theme: getSystemTheme(),
    hasManualPreference: false,
  };
};

const initialState = getInitialThemeState();

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: initialState.theme,
      hasManualPreference: initialState.hasManualPreference,

      setTheme: (newTheme) => {
        const validated = newTheme === 'light' ? 'light' : 'dark';
        set({ theme: validated, hasManualPreference: true });
        get().applyTheme(validated);
      },

      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        set({ theme: next, hasManualPreference: true });
        get().applyTheme(next);
      },

      resetThemePreference: () => {
        safeRemoveItem(STORAGE_KEYS.THEME_PREFERENCE);
        const systemTheme = getSystemTheme();
        set({ theme: systemTheme, hasManualPreference: false });
        get().applyTheme(systemTheme);
      },

      applyTheme: (overrideTheme) => {
        const activeTheme = overrideTheme || get().theme;
        const isDark = activeTheme === 'dark';

        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', isDark);
        }
      },

      listenToSystemChanges: () => {
        if (typeof window === 'undefined') return undefined;

        const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
        const handleSystemChange = (e) => {
          if (!get().hasManualPreference) {
            const next = e.matches ? 'dark' : 'light';
            set({ theme: next });
            get().applyTheme(next);
          }
        };

        const handleStorageSync = (e) => {
          if (e.key !== STORAGE_KEYS.THEME_PREFERENCE) return;
          if (!e.newValue) {
            const systemTheme = getSystemTheme();
            set({ theme: systemTheme, hasManualPreference: false });
            get().applyTheme(systemTheme);
            return;
          }

          try {
            const parsed = JSON.parse(e.newValue);
            const nextTheme = parsed?.state?.theme;
            if (nextTheme === 'light' || nextTheme === 'dark') {
              set({
                theme: nextTheme,
                hasManualPreference: Boolean(parsed?.state?.hasManualPreference ?? true),
              });
              get().applyTheme(nextTheme);
            }
          } catch {
            // Ignore malformed cross-tab storage payloads
          }
        };

        mediaQuery?.addEventListener('change', handleSystemChange);
        window.addEventListener('storage', handleStorageSync);

        return () => {
          mediaQuery?.removeEventListener('change', handleSystemChange);
          window.removeEventListener('storage', handleStorageSync);
        };
      },
    }),
    {
      name: STORAGE_KEYS.THEME_PREFERENCE,
      version: 1,
      storage: createJSONStorage(() => zustandSafeStorage),
      partialize: (state) => ({
        theme: state.theme,
        hasManualPreference: state.hasManualPreference,
      }),
      migrate: (persistedState) => {
        if (!persistedState || persistedState.theme === 'system' || !persistedState.theme) {
          return {
            theme: getSystemTheme(),
            hasManualPreference: false,
          };
        }
        return {
          theme: persistedState.theme === 'light' ? 'light' : 'dark',
          hasManualPreference: Boolean(persistedState.hasManualPreference ?? true),
        };
      },
    }
  )
);

export default useThemeStore;
