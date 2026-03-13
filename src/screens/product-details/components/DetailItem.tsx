import React, { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@core';

interface DetailItemProps {
  label: string;
  value: string;
  theme: any;
}

export const DetailItem: FC<DetailItemProps> = ({ label, value, theme }) => (
  <View style={styles.detailRow}>
    <Text
      variant="regular13"
      color={theme.text.tertiary}
      style={styles.detailLabel}
    >
      {label}
    </Text>
    <Text variant="medium13" style={styles.detailValue}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailLabel: {
    width: 90,
  },
  detailValue: {
    flex: 1,
  },
});
