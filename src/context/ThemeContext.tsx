import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type PortfolioTheme = 'lavender' | 'midnight-ocean' | 'minty-pop';

export interface ThemeMeta {
  id: PortfolioTheme;
  label: string;
  shortLabel: string;
  description: string;
  swatch: string;
}

export const PORTFOLIO_THEMES: ThemeMeta[] = [
  {
    id: 'lavender',
    label: 'Lavender',
    shortLabel: 'Lavender',
    description: 'Rich lavender garden with wisteria, orchid & periwinkle tones',
    swatch: '#B99AD9',
  },
  {
    id: 'midnight-ocean',
    label: 'Midnight Ocean',
    shortLabel: 'Ocean',
    description: 'Deep indigo, Persian blue & royal blue dark theme',
    swatch: '#4169E1',
  },
  {
    id: 'minty-pop',
    label: 'Minty Pop',
    shortLabel: 'Minty Pop',
    description: 'Colourful pastel studio with mint, aqua, pink, lavender & butter yellow',
    swatch: '#A9E8CB',
  },
];

export const THEME_STORAGE_KEY = 'shruti-portfolio-theme';

function isValidTheme(value: string | null): value is PortfolioTheme {
  return (
    value === 'lavender' ||
    value === 'midnight-ocean' ||
    value === 'minty-pop'
  );
}

function readInitialTheme(): PortfolioTheme {
  if (typeof window === 'undefined') return 'lavender';
  const attr = document.documentElement.getAttribute('data-theme');
  if (isValidTheme(attr)) return attr;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
  } catch {
    // Ignore storage access failures
  }
  return 'lavender';
}

interface ThemeContextValue {
  theme: PortfolioTheme;
  setTheme: (next: PortfolioTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setThemeState] = useState<PortfolioTheme>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access failures
    }
  }, [theme]);

  const setTheme = useCallback((next: PortfolioTheme) => {
    document.documentElement.setAttribute('data-theme', next);
    setThemeState(next);
  }, []);

  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
