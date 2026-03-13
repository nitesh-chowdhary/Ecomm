import React, { type FC } from 'react';
import { StyleSheet, TextInput as RNTextInput, View } from 'react-native';
import { useTheme } from '@providers';
import { Text } from '../text';
import type { TextInputProps } from './type';

export const TextInput: FC<TextInputProps> = ({
  label,
  style,
  placeholderTextColor,
  ...rest
}) => {
  const { theme } = useTheme();

  return (
    <View>
      {label ? (
        <Text variant="medium13" color={theme.text.secondary} style={styles.label}>
          {label}
        </Text>
      ) : null}
      <RNTextInput
        style={[styles.input, { color: theme.text.primary, borderColor: theme.border }, style]}
        placeholderTextColor={placeholderTextColor ?? theme.text.disabled}
        {...rest}
      />
    </View>
  );
};

export type { TextInputProps };

const styles = StyleSheet.create({
  label: {
    marginBottom: 4,
  },
  input: {
    height: 42,
    fontSize: 15,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
});
