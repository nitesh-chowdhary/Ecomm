import React from 'react';
import { ListRenderItem, StyleSheet, View } from 'react-native';

import { Screen, FlatList, Text } from '@core';
import { Header } from '@ui';
import { useTheme } from '@providers';
import type { CartItem } from '@types';

import { useCart } from './useCart';
import { CartItemCard } from './components/CartItem';

const CartScreen = () => {
  const { theme } = useTheme();
  const {
    cartItems,
    totalItems,
    favCount,
    priceBreakdown,
    onIncrement,
    onDecrement,
    onRemove,
    onMoveToFavourites,
    onClearCart,
  } = useCart();

  const renderItem: ListRenderItem<CartItem> = ({ item }) => (
    <CartItemCard
      item={item}
      onIncrement={onIncrement}
      onDecrement={onDecrement}
      onRemove={onRemove}
      onMoveToFavourites={onMoveToFavourites}
    />
  );

  const isEmpty = cartItems.length === 0;

  return (
    <Screen>
      <Header
        title="Cart"
        right={
          <View style={styles.headerRight}>
            <Text variant="regular12" color={theme.text.secondary}>
              {totalItems} items · {favCount} favourites
            </Text>
            {!isEmpty && (
              <Text
                variant="medium12"
                color={theme.error.main}
                onPress={onClearCart}
              >
                Clear
              </Text>
            )}
          </View>
        }
      />

      {isEmpty ? (
        <View style={styles.emptyContainer}>
          <Text variant="semiBold18" color={theme.text.disabled}>
            Your cart is empty
          </Text>
          <Text
            variant="regular14"
            color={theme.text.tertiary}
            style={styles.emptySubtext}
          >
            Browse products and add items to your cart
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={item => item.product.id.toString()}
            contentContainerStyle={styles.listContent}
          />

          {/* Price */}
          <View
            style={[
              styles.priceCard,
              {
                backgroundColor: theme.content.primary,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.priceRow}>
              <Text variant="regular14" color={theme.text.secondary}>
                Subtotal
              </Text>
              <Text variant="regular14">
                ${priceBreakdown.subtotal.toFixed(2)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text variant="regular14" color={theme.toast.success}>
                Discount
              </Text>
              <Text variant="regular14" color={theme.toast.success}>
                -${priceBreakdown.totalDiscount.toFixed(2)}
              </Text>
            </View>
            <View
              style={[styles.totalDivider, { backgroundColor: theme.divider }]}
            />
            <View style={styles.priceRow}>
              <Text variant="semiBold16">Total</Text>
              <Text variant="bold18" color={theme.primary}>
                ${priceBreakdown.finalTotal.toFixed(2)}
              </Text>
            </View>
          </View>
        </>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  headerRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptySubtext: {
    marginTop: 8,
  },
  listContent: {
    paddingBottom: 8,
  },
  priceCard: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalDivider: {
    height: 1,
    marginVertical: 4,
  },
});

export default CartScreen;
