import React, { type FC } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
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
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <Chip
        label="All"
        selected={selected === ''}
        onPress={() => onSelect('')}
      />
      {categories.map(cat => (
        <Chip
          key={cat}
          label={cat}
          selected={selected === cat}
          onPress={() => onSelect(cat)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
});
