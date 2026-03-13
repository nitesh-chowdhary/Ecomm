import type { ColorValue } from 'react-native';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  activeColor?: ColorValue;
  inactiveColor?: ColorValue;
}
