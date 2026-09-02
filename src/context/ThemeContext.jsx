/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { THEMES } from './themeConstants';

export { THEMES };

const ThemeContext = createContext({
  theme: THEMES.LIGHT,
  setTheme: () => {},
  cycleTheme: () => {},
  isDark: false,
  isLight: true,
  isMonochrome: false,
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ox_portfolio_theme');
      if (saved && Object.values(THEMES).includes(saved)) {
        return saved;
      }
      return THEMES.LIGHT;
    }
    return THEMES.LIGHT;
  });

  const setTheme = (nextTheme) => {
    if (Object.values(THEMES).includes(nextTheme)) {
      setThemeState(nextTheme);
    }
  };

  const cycleTheme = () => {
    setThemeState((current) => {
      if (current === THEMES.DARK) return THEMES.LIGHT;
      if (current === THEMES.LIGHT) return THEMES.MONOCHROMATIC;
      return THEMES.DARK;
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);

    if (theme === THEMES.DARK) {
      root.classList.add('dark');
      root.classList.remove('theme-monochrome');
    } else if (theme === THEMES.MONOCHROMATIC) {
      root.classList.remove('dark');
      root.classList.add('theme-monochrome');
    } else {
      root.classList.remove('dark');
      root.classList.remove('theme-monochrome');
    }

    try {
      localStorage.setItem('ox_portfolio_theme', theme);
    } catch {
      // Ignore local storage errors in sandboxed frames
    }
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      cycleTheme,
      isDark: theme === THEMES.DARK,
      isLight: theme === THEMES.LIGHT,
      isMonochrome: theme === THEMES.MONOCHROMATIC,
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
