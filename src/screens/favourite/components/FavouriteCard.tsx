import React, { type FC } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '@core';
import { useTheme } from '@providers';
import type { Product } from '@types';

interface FavouriteCardProps {
  item: Product;
  onPress: (id: number) => void;
  onRemove: (id: number) => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

export const FavouriteCard: FC<FavouriteCardProps> = ({
  item,
  onPress,
  onRemove,
  onAddToCart,
  isInCart,
}) => {
  const { theme } = useTheme();
  const discountedPrice = item.price * (1 - item.discountPercentage / 100);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress(item.id)}
      style={[
        styles.card,
        { backgroundColor: theme.content.primary, borderColor: theme.border },
      ]}
    >
      <Image
        source={{ uri: item.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.info}>
        <Text variant="medium14" numberOfLines={1}>
          {item.title}
        </Text>
        {item.brand ? (
          <Text
            variant="regular12"
            color={theme.text.secondary}
            numberOfLines={1}
          >
            {item.brand}
          </Text>
        ) : null}
        <View style={styles.priceRow}>
          <Text variant="semiBold14" color={theme.primary}>
            ${discountedPrice.toFixed(2)}
          </Text>
          <Text
            variant="regular11"
            color={theme.text.disabled}
            style={styles.strikethrough}
          >
            ${item.price.toFixed(2)}
          </Text>
        </View>
        <Text variant="regular11" color={theme.text.tertiary}>
          {'✰'} {item.rating.toFixed(1)}
        </Text>
        <View style={styles.actionRow}>
          <Text
            variant="medium12"
            color={isInCart ? theme.text.disabled : theme.primary}
            onPress={() => !isInCart && onAddToCart(item)}
          >
            {isInCart ? 'In Cart' : 'Add to Cart'}
          </Text>

          <Text
            variant="medium12"
            color={theme.error.main}
            onPress={() => onRemove(item.id)}
          >
            Remove
          </Text>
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
    gap: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
});
