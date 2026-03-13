import { Color } from '@styles';

export type Theme = 'dark' | 'light';

export interface ThemeContextType {
  theme: Color;
  mode: Theme;
  toggle: () => void;
}
