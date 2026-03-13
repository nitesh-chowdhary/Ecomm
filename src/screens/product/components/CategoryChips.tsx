import React, { type FC } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Chip } from '@core';

interface CategoryChipsProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export const CategoryChips: FC<CategoryChipsProps> = ({
  categories,
  selected,
  onSelect,
}) => (
  <FlatList
    horizontal
    data={['', ...categories]}
    keyExtractor={item => item || 'all'}
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.container}
    renderItem={({ item }) => (
      <Chip
        label={item || 'All'}
        selected={selected === item}
        onPress={() => onSelect(item)}
      />
    )}
  />
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
});
