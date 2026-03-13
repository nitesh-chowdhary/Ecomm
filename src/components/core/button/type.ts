import { ColorValue, TouchableOpacityProps } from 'react-native';

import { TextProps } from '../text/type';
import { ButtonVariant, EdgeVariant } from './style';
import { PropsWithChildren, ReactNode } from 'react';

export interface ButtonProps extends TouchableOpacityProps, PropsWithChildren {
  textProps?: TextProps;
  bgColor?: ColorValue;
  variant?: ButtonVariant;
  edge?: EdgeVariant;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
}
