import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { Text } from '../text';
import { useTheme } from '@providers';

export type Props = { error: Error; resetError: () => void };

export const FallbackComponent = (props: Props) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="bold45" color={theme.text.primary}>
          Oops!
        </Text>
        <Text variant="semiBold24" color={theme.text.secondary}>
          {"There's an error"}
        </Text>
        <Text variant="regular16" color={theme.error.main} style={styles.error}>
          {props.error.toString()}
        </Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={props.resetError}
          activeOpacity={0.7}
        >
          <Text variant="bold16" color={theme.text.white}>
            Try again
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    marginHorizontal: 16,
    alignItems: 'center',
  },
  error: {
    paddingVertical: 16,
    textAlign: 'center',
  },
  button: {
    borderRadius: 50,
    paddingVertical: 14,
    paddingHorizontal: 24,
    width: '100%',
    marginTop: 50,
    alignItems: 'center',
  },
});
