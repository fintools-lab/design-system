import { buildTheme, type Theme } from '@fintools-lab/tokens/native';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

const ThemeContext = createContext<Theme>(buildTheme(false));

export interface ThemeProviderProps {
  children: ReactNode;
  /** Force a mode. Defaults to the system color scheme. */
  dark?: boolean;
  /** Or pass a full theme (e.g. from the app's own preferences store). */
  theme?: Theme;
}

/** Provides the fintools theme to every @fintools-lab/ui-native component. */
export const ThemeProvider = ({ children, dark, theme }: ThemeProviderProps) => {
  const system = useColorScheme();
  const isDark = dark ?? system === 'dark';
  const value = useMemo(() => theme ?? buildTheme(isDark), [theme, isDark]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/** Current theme. Without a provider, components render in the light theme. */
export const useTheme = (): Theme => useContext(ThemeContext);
