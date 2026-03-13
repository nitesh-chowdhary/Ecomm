import type {
  ColorValue,
  TextProps as RNTextProps,
  TextStyle,
} from 'react-native';
import { type TextVarint } from './style';

export interface TextProps extends RNTextProps {
  color?: ColorValue;
  variant?: TextVarint;
  size?: TextStyle['fontSize'];
  weight?: TextStyle['fontWeight'];
  family?: TextStyle['fontFamily'];
  style?: TextStyle;
}
