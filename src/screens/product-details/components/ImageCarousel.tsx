import React, { FC } from 'react';
import { Dimensions, FlatList, Image, StyleSheet } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = 300;

interface ImageCarouselProps {
  images: string[];
}

const renderItem = ({ item }: { item: string }) => (
  <Image source={{ uri: item }} style={styles.image} resizeMode="contain" />
);

export const ImageCarousel: FC<ImageCarouselProps> = ({ images }) => {
  return (
    <FlatList
      data={images}
      renderItem={renderItem}
      keyExtractor={(_, index) => index.toString()}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
});
