import React, { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@core';

interface HeaderProps {
  title: string;
  right?: ReactNode;
}

export const Header: FC<HeaderProps> = ({ title, right }) => (
  <View style={styles.container}>
    <Text variant="bold24">{title}</Text>
    {right && <View>{right}</View>}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
});
