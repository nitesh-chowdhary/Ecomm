import { type FC } from 'react';
import { Text as RNText } from 'react-native';

import type { TextProps } from './type';
import { textVariant } from './style';
import { useTheme } from '@providers';

export const Text: FC<TextProps> = props => {
  const {
    children,
    color,
    variant = 'base',
    family,
    weight,
    style,
    ...rest
  } = props;

  const { theme } = useTheme();

  return (
    <RNText
      style={[
        textVariant[variant],
        {
          color: color ?? theme.text.primary,
          ...(weight && { fontWeight: weight }),
          ...(family && { fontFamily: family }),
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </RNText>
  );
};

export type { TextProps };
