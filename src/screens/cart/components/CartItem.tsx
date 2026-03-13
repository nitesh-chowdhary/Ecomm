import React, { type FC } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

import { Text } from '@core';
import { useTheme } from '@providers';
import type { CartItem as CartItemType } from '@types';

interface CartItemProps {
  item: CartItemType;
  onPress: (id: number) => void;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
  onMoveToFavourites: (item: CartItemType) => void;
}

export const CartItemCard: FC<CartItemProps> = ({
  item,
  onPress,
  onIncrement,
  onDecrement,
  onRemove,
  onMoveToFavourites,
}) => {
  const { theme } = useTheme();
  const { product, quantity } = item;
  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);
  const itemTotal = discountedPrice * quantity;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress(product.id)}
      style={[
        styles.card,
        { backgroundColor: theme.content.primary, borderColor: theme.border },
      ]}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.info}>
        <Text variant="medium14" numberOfLines={1}>
          {product.title}
        </Text>
        <View style={styles.priceRow}>
          <Text variant="semiBold14" color={theme.primary}>
            ${discountedPrice.toFixed(2)}
          </Text>
          <Text
            variant="regular11"
            color={theme.text.disabled}
            style={styles.strikethrough}
          >
            ${product.price.toFixed(2)}
          </Text>
        </View>

        <View style={styles.quantityRow}>
          <TouchableOpacity
            onPress={() => onDecrement(product.id)}
            style={[styles.qtyBtn, { borderColor: theme.border }]}
          >
            <Text variant="bold16">−</Text>
          </TouchableOpacity>
          <Text variant="semiBold14" style={styles.qtyText}>
            {quantity}
          </Text>
          <TouchableOpacity
            onPress={() => onIncrement(product.id)}
            style={[styles.qtyBtn, { borderColor: theme.border }]}
          >
            <Text variant="bold16">+</Text>
          </TouchableOpacity>
          <Text
            variant="semiBold14"
            color={theme.primary}
            style={styles.itemTotal}
          >
            ${itemTotal.toFixed(2)}
          </Text>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity onPress={() => onMoveToFavourites(item)}>
            <Text variant="medium12" color={theme.primary}>
              Move to Favourites
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onRemove(product.id)}>
            <Text variant="medium12" color={theme.error.main}>
              Remove
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
  },
  image: {
    width: 100,
    height: '100%',
    backgroundColor: '#f5f5f5',
  },
  info: {
    flex: 1,
    padding: 10,
    gap: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    minWidth: 20,
    textAlign: 'center',
  },
  itemTotal: {
    marginLeft: 'auto',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
