import React, { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@core';
import { useTheme } from '@providers';
import type { Review } from '@types';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: FC<ReviewCardProps> = ({ review }) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.card,
        { borderColor: theme.border, backgroundColor: theme.content.primary },
      ]}
    >
      <View style={styles.header}>
        <Text variant="medium14">{review.reviewerName}</Text>
        <Text variant="regular12" color={theme.text.tertiary}>
          {new Date(review.date).toLocaleDateString()}
        </Text>
      </View>
      <Text variant="regular12" color="#f59e0b">
        ✰ {review.rating}
      </Text>
      <Text variant="regular13" color={theme.text.secondary}>
        {review.comment}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
