import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Appearance, StatusBar } from 'react-native';

import type { Theme, ThemeContextType } from './type';
import { color } from '@styles';
import { storage, STORAGE_KEYS } from '@utils';

const ThemeContext = createContext<ThemeContextType | null>(null);

const getInitialTheme = (): Theme => {
  const savedTheme = storage.getString(STORAGE_KEYS.THEME_MODE);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  const systemScheme = Appearance.getColorScheme();
  return systemScheme === 'light' ? 'light' : 'dark';
};

export const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const [mode, setMode] = useState<Theme>(getInitialTheme);

  const toggle = () => {
    setMode(prev => {
      const newMode = prev === 'dark' ? 'light' : 'dark';
      storage.setString(STORAGE_KEYS.THEME_MODE, newMode);
      Appearance.setColorScheme(newMode);
      return newMode;
    });
  };

  const value: ThemeContextType = {
    theme: mode === 'dark' ? color.dark : color.light,
    mode,
    toggle,
  };

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      const newMode: Theme = colorScheme === 'light' ? 'light' : 'dark';
      setMode(newMode);
      storage.setString(STORAGE_KEYS.THEME_MODE, newMode);
    });
    return () => subscription.remove();
  }, []);

  return (
    <ThemeContext.Provider value={value}>
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={value.theme.background}
      />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
