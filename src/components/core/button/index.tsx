import { TouchableOpacity, View } from 'react-native';
import type { FC } from 'react';

import { Text } from '../text';
import { buttonVariant, edgeVariant } from './style';

import type { ButtonProps } from './type';
import { Spinner } from '../spinner';
import { layout } from '@styles';
import { useTheme } from '@providers';

export const Button: FC<ButtonProps> = props => {
  const {
    children,
    textProps,
    bgColor,
    variant = 'contained',
    edge = 'rounded',
    loading = false,
    disabled = false,
    startIcon,
    endIcon,
    style,
    ...restProps
  } = props;

  const { theme } = useTheme();

  const isDisabled = disabled || loading;

  const getBackgroundColor = () => {
    if (variant === 'outlined' || variant === 'ghost') {
      return 'transparent';
    }
    return bgColor ?? theme.primary;
  };

  const getTextColor = () => {
    if (variant === 'outlined' || variant === 'ghost') {
      return bgColor ?? theme.primary;
    }
    return theme.text.white;
  };

  return (
    <TouchableOpacity
      {...restProps}
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[
        {
          backgroundColor: getBackgroundColor(),
          borderColor: bgColor ?? theme.primary,
        },
        edgeVariant[edge],
        buttonVariant[variant],
        isDisabled && { opacity: 0.5 },
        style,
      ]}
    >
      <View style={[layout.rowCenter, { gap: 10 }]}>
        {loading && <Spinner size={20} />}
        {!loading && startIcon}
        {typeof children === 'string' ? (
          <Text {...textProps} variant="bold16" color={getTextColor()}>
            {children}
          </Text>
        ) : (
          children
        )}
        {!loading && endIcon}
      </View>
    </TouchableOpacity>
  );
};
