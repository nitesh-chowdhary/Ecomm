import React, { type FC } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from '@core';
import { useTheme } from '@providers';
import { SORT_OPTIONS } from '../const';

type SortOption = (typeof SORT_OPTIONS)[number]['key'];

interface SortChipsProps {
  selected: SortOption;
  onSelect: (sort: SortOption) => void;
}

export const SortChips: FC<SortChipsProps> = ({ selected, onSelect }) => {
  const { theme } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {SORT_OPTIONS.map(opt => (
        <Chip
          key={opt.key}
          label={opt.label}
          selected={selected === opt.key}
          onPress={() => onSelect(opt.key)}
          inactiveColor={theme.text.secondary}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 6,
  },
});
