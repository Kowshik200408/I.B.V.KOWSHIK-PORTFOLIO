import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeMode = 'aurora' | 'mixed' | 'light' | 'dark' | 'emerald';

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'aurora',
  setTheme: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('portfolio_active_theme_v3');
    if (saved === 'aurora' || saved === 'mixed' || saved === 'light' || saved === 'dark' || saved === 'emerald') {
      return saved as ThemeMode;
    }
    // Default to the requested mixed duo-tone theme
    return 'aurora';
  });

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    localStorage.setItem('portfolio_active_theme_v3', mode);
  };

  const toggleTheme = () => {
    setThemeState((prev) => {
      const cycle: ThemeMode[] = ['aurora', 'mixed', 'light', 'dark', 'emerald'];
      const nextIndex = (cycle.indexOf(prev) + 1) % cycle.length;
      const next = cycle[nextIndex];
      localStorage.setItem('portfolio_active_theme_v3', next);
      return next;
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-aurora', 'theme-mixed', 'theme-dark', 'theme-light', 'theme-emerald');
    root.classList.add(`theme-${theme}`);
    
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
