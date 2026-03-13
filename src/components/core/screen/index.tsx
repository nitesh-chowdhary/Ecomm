import type { FC } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@styles';
import { useTheme } from '@providers';
import type { ScreenProps } from './type';

export const Screen: FC<ScreenProps> = props => {
  const {
    edge = ['top', 'bottom', 'left', 'right'],
    scrollEnable = false,
    children,
    containerStyle = {},
    containerProps = {},
    keyboardProps = {},
    keyboardStyle = {},
    scrollViewProps = {},
    scrollViewStyle = {},
  } = props;

  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const edgeInsets = edge.map(side => {
    const capatilize = side[0].toUpperCase() + side.slice(1);
    return { [`padding${capatilize}`]: insets[side] };
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[
        layout.flex1,
        { backgroundColor: theme.background },
        keyboardStyle,
      ]}
      {...keyboardProps}
    >
      <View
        style={[
          layout.flex1,
          { backgroundColor: theme.background },
          ...edgeInsets,
          containerStyle,
        ]}
        {...containerProps}
      >
        {scrollEnable ? (
          <ScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            style={scrollViewStyle}
            {...scrollViewProps}
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </View>
    </KeyboardAvoidingView>
  );
};
