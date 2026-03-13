import React from 'react';
import { ListRenderItem, StyleSheet, View } from 'react-native';

import { Screen, FlatList, Text } from '@core';
import { SearchBar, Header } from '@ui';
import { useTheme } from '@providers';
import type { Product } from '@types';

import { useProduct } from './useProduct';
import { ProductCard, CategoryChips, SortChips } from './components';

const ProductScreen = () => {
  const {
    products,
    isLoading,
    categories,
    selectedCategory,
    searchQuery,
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
        value={searchQuery}
        onChangeText={onSearch}
        placeholder="Search products..."
      />

      <View style={styles.space}>
        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onSelect={onCategorySelect}
        />

        <SortChips selected={sortBy} onSelect={onSortChange} />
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
});

export default ProductScreen;
