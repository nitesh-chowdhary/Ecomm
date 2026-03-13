import React from 'react';
import { ListRenderItem, StyleSheet, View } from 'react-native';

import { Screen, FlatList, Text } from '@core';
import { SearchBar, Header } from '@ui';
import { useTheme } from '@providers';
import type { Product } from '@types';

import { useProduct } from './useProduct';
import { ProductCard, CategoryChips, SortChips } from './components';

const ProductScreen = () => {
  const { theme } = useTheme();
  const {
    products,
    isLoading,
    categories,
    selectedCategory,
    searchText,
    sortBy,
    onCategorySelect,
    onSearch,
    onSortChange,
    onProductPress,
    onEndReached,
  } = useProduct();

  const renderItem: ListRenderItem<Product> = ({ item }) => (
    <ProductCard item={item} onPress={onProductPress} />
  );

  return (
    <Screen>
      <Header title="Products" />

      <SearchBar
        value={searchText}
        onChangeText={onSearch}
        placeholder="Search products..."
      />

      <View style={styles.space}>
        <View style={styles.row}>
          <Text variant="medium12" color={theme.text.secondary}>Category</Text>
          <CategoryChips
            categories={categories}
            selected={selectedCategory}
            onSelect={onCategorySelect}
          />
        </View>

        <View style={styles.row}>
          <Text variant="medium12" color={theme.text.secondary}>Sort By</Text>
          <SortChips selected={sortBy} onSelect={onSortChange} />
        </View>
      </View>

      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        isLoading={isLoading}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        contentContainerStyle={styles.listContent}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  errorText: {
    padding: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  space: { gap: 10, marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16 },
});

export default ProductScreen;
