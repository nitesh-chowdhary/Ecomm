import type { PropsWithChildren } from 'react';
import type {
  KeyboardAvoidingViewProps,
  ScrollViewProps,
  StyleProp,
  ViewProps,
  ViewStyle,
} from 'react-native';

export interface ScreenProps extends PropsWithChildren {
  edge?: ['top', 'bottom', 'left', 'right'];
  scrollEnable?: boolean;
  containerProps?: Omit<ViewProps, 'style'>;
  containerStyle?: ViewStyle;
  keyboardProps?: Omit<KeyboardAvoidingViewProps, 'style'>;
  keyboardStyle?: StyleProp<ViewStyle>;
  scrollViewProps?: Omit<ScrollViewProps, 'style'>;
  scrollViewStyle?: StyleProp<ViewStyle>;
}
