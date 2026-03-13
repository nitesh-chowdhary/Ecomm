import React from 'react';
import { ListRenderItem, ScrollView, StyleSheet, View } from 'react-native';
import { Screen, FlatList, Text, Chip } from '@core';
import { SearchBar, Header } from '@ui';
import { useTheme } from '@providers';
import type { Product } from '@types';
import { useFavourite } from './useFavourite';
import { FavouriteCard } from './components/FavouriteCard';

const SORT_OPTIONS = [
  { key: 'default' as const, label: 'Default' },
  { key: 'price-asc' as const, label: 'Price ↑' },
  { key: 'price-desc' as const, label: 'Price ↓' },
  { key: 'rating' as const, label: 'Rating' },
];

const FavouriteScreen = () => {
  const { theme } = useTheme();
  const {
    items,
    totalCount,
    searchText,
    sortBy,
    onSearch,
    onSortChange,
    onProductPress,
    onRemove,
    onAddToCart,
    isInCart,
    onEndReached,
  } = useFavourite();

  const renderItem: ListRenderItem<Product> = ({ item }) => (
    <FavouriteCard
      item={item}
      onPress={onProductPress}
      onRemove={onRemove}
      onAddToCart={onAddToCart}
      isInCart={isInCart(item.id)}
    />
  );

  return (
    <Screen>
      <Header title="Favourites" />

      {totalCount === 0 ? (
        <View style={styles.emptyContainer}>
          <Text variant="semiBold18" color={theme.text.disabled}>
            No favourites yet
          </Text>
        </View>
      ) : (
        <>
          <SearchBar
            value={searchText}
            onChangeText={onSearch}
            placeholder="Search favourites..."
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sortContainer}
            style={styles.sortScroll}
          >
            {SORT_OPTIONS.map(item => (
              <Chip
                key={item.key}
                label={item.label}
                selected={sortBy === item.key}
                onPress={() => onSortChange(item.key)}
                inactiveColor={theme.text.secondary}
              />
            ))}
          </ScrollView>

          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            contentContainerStyle={styles.listContent}
            emptyListUI={
              <View style={styles.emptyContainer}>
                <Text variant="regular14" color={theme.text.disabled}>
                  No results found
                </Text>
              </View>
            }
          />
        </>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptySubtext: {
    marginTop: 8,
  },
  sortScroll: {
    flexGrow: 0,
    paddingBottom: 10,
  },
  sortContainer: {
    paddingHorizontal: 16,
    gap: 6,
  },
  listContent: {
    paddingBottom: 16,
  },
});

export default FavouriteScreen;
