import React, { type FC } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from '@core';
import { useTheme } from '@providers';
import type { Product } from '@types';

interface ProductCardProps {
  item: Product;
  onPress: (id: number) => void;
}

export const ProductCard: FC<ProductCardProps> = ({ item, onPress }) => {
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
          <Text variant="semiBold16" color={theme.primary}>
            ${discountedPrice.toFixed(2)}
          </Text>
          <Text
            variant="regular12"
            color={theme.text.disabled}
            style={styles.strikethrough}
          >
            ${item.price.toFixed(2)}
          </Text>
          <Text variant="medium11" color={theme.error.main}>
            -{item.discountPercentage.toFixed(0)}%
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Text variant="regular12" color={theme.text.tertiary}>
            {'★'} {item.rating.toFixed(1)}
          </Text>
          <Text
            variant="regular11"
            color={item.stock > 0 ? theme.toast.success : theme.error.main}
          >
            {item.availabilityStatus}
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
    width: 110,
    height: 120,
    backgroundColor: '#f5f5f5',
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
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
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
