import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Screen, Text, Button, Spinner } from '@core';
import { useTheme } from '@providers';
import { layout } from '@styles';

import { useProductDetails } from './useProductDetails';
import { DetailItem } from './components/DetailItem';
import { ReviewCard } from './components/ReviewCard';
import { ImageCarousel } from './components/ImageCarousel';

const ProductDetails = () => {
  const { theme } = useTheme();
  const {
    product,
    isLoading,
    showStatus,
    statusMessage,
    discountedPrice,
    descriptionText,
    showReadMore,
    isReadMore,
    isFavourite,
    isInCart,
    goBack,
    toggleReadMore,
    handleAddToCart,
    handleToggleFavourite,
  } = useProductDetails();

  return (
    <Screen scrollEnable>
      {showStatus || !product ? (
        <View style={[layout.flex1, layout.center]}>
          {isLoading ? (
            <Spinner />
          ) : (
            <Text variant="regular16" color={theme.error.main}>
              {statusMessage}
            </Text>
          )}
        </View>
      ) : (
        <>
          <Button variant="ghost" onPress={goBack} style={styles.backBtn}>
            <Text variant="medium16" color={theme.primary}>
              {'← Back'}
            </Text>
          </Button>

          <ImageCarousel images={product.images} />

          <View style={styles.content}>
            <Text variant="bold20">{product.title}</Text>
            <Text variant="regular13" color={theme.text.secondary}>
              {product.brand ? `${product.brand} · ` : ''}
              {product.category}
            </Text>

            <View style={styles.priceRow}>
              <Text variant="bold24" color={theme.primary}>
                ${discountedPrice.toFixed(2)}
              </Text>
              <Text
                variant="regular16"
                color={theme.text.disabled}
                style={styles.strikethrough}
              >
                ${product.price.toFixed(2)}
              </Text>
              <View
                style={[
                  styles.discountBadge,
                  { backgroundColor: theme.error.container },
                ]}
              >
                <Text variant="medium12" color={theme.error.main}>
                  -{product.discountPercentage.toFixed(0)}%
                </Text>
              </View>
            </View>

            <View style={styles.metaRow}>
              <Text variant="medium14" color="#f59e0b">
                {'✰'} {product.rating.toFixed(1)}
              </Text>
              <Text
                variant="medium13"
                color={
                  product.stock > 0 ? theme.toast.success : theme.error.main
                }
              >
                {product.availabilityStatus} ({product.stock} left)
              </Text>
            </View>

            <View style={styles.actionRow}>
              <View style={styles.actionBtn}>
                <Button
                  onPress={handleAddToCart}
                  disabled={product.stock <= 0 || isInCart}
                >
                  {isInCart ? 'In Cart' : 'Add to Cart'}
                </Button>
              </View>
              <View style={styles.favBtn}>
                <Button variant="outlined" onPress={handleToggleFavourite}>
                  {isFavourite ? 'Saved' : 'Favourite'}
                </Button>
              </View>
            </View>

            {product.stock > 0 && (
              <Text variant="regular11" color={theme.text.tertiary}>
                Min. order: {product?.minimumOrderQuantity} items
              </Text>
            )}

            <View
              style={[styles.divider, { backgroundColor: theme.divider }]}
            />

            <Text variant="semiBold16">Description</Text>
            <Text variant="regular14" color={theme.text.secondary}>
              {descriptionText}
              {showReadMore && !isReadMore ? '...' : ''}
            </Text>
            {showReadMore && (
              <Text
                variant="medium13"
                color={theme.primary}
                onPress={toggleReadMore}
              >
                {isReadMore ? 'Show less' : 'Read more'}
              </Text>
            )}

            <View
              style={[styles.divider, { backgroundColor: theme.divider }]}
            />

            <Text variant="semiBold16">Product Details</Text>
            <View style={styles.detailsGrid}>
              <DetailItem
                label="Warranty"
                value={product.warrantyInformation}
                theme={theme}
              />
              <DetailItem
                label="Return"
                value={product.returnPolicy}
                theme={theme}
              />
              <DetailItem
                label="Shipping"
                value={product.shippingInformation}
                theme={theme}
              />
              <DetailItem label="SKU" value={product.sku} theme={theme} />
              <DetailItem
                label="Weight"
                value={`${product?.weight} kg`}
                theme={theme}
              />
            </View>

            {product.reviews.length > 0 && (
              <>
                <View
                  style={[styles.divider, { backgroundColor: theme.divider }]}
                />
                <Text variant="semiBold16">
                  Reviews ({product.reviews.length})
                </Text>
                <View style={styles.reviewsList}>
                  {product.reviews.map((review, index) => (
                    <ReviewCard key={index} review={review} />
                  ))}
                </View>
              </>
            )}
          </View>
        </>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  backBtn: {
    alignSelf: 'flex-start',
    width: 'auto',
    paddingHorizontal: 16,
  },
  content: {
    padding: 16,
    gap: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  actionBtn: {
    flex: 2,
  },
  favBtn: {
    flex: 1,
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  detailsGrid: {
    gap: 6,
  },
  reviewsList: {
    gap: 10,
  },
});

export default ProductDetails;
