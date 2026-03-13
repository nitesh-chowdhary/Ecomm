import React, { type FC } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@providers';
import { Text } from '../text';
import type { ChipProps } from './type';

export const Chip: FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  activeColor,
  inactiveColor,
}) => {
  const { theme } = useTheme();
  const active = activeColor ?? theme.primary;
  const inactive = inactiveColor ?? theme.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? active : 'transparent',
          borderColor: selected ? active : inactive,
        },
      ]}>
      <Text
        variant="medium12"
        color={selected ? theme.text.white : inactive}
        numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export type { ChipProps };

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    height: 30,
    justifyContent: 'center',
  },
});
