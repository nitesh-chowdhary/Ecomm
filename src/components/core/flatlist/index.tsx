import { FlatList as RNFlatList, StyleSheet, View } from 'react-native';

import { layout } from '@styles';

import type { FlatListProps } from './type';
import { Spinner } from '../spinner';

export function FlatList<T>(props: FlatListProps<T>) {
  const {
    emptyListUI,
    isLoading = false,
    loadingData = new Array(20).fill(null),
    renderLoadingItem,
    isError,
    errorUI,
    renderItem,
    data,
    ...rest
  } = props;

  const hasData = !!data && data.length > 0;
  const shouldShowSpinner = isLoading && !hasData && !renderLoadingItem;
  const shouldShowSkeleton = isLoading && !hasData && !!renderLoadingItem;

  if (isError && !hasData) return errorUI ?? null;

  if (shouldShowSpinner) {
    return (
      <View style={StyleSheet.compose(layout.flex1, layout.center)}>
        <Spinner size={50} />
      </View>
    );
  }

  if (!isLoading && !hasData) return emptyListUI ?? null;

  const finalData = shouldShowSkeleton ? loadingData : data;
  const finalItemToRender = shouldShowSkeleton ? renderLoadingItem : renderItem;

  return (
    <RNFlatList
      {...rest}
      showsHorizontalScrollIndicator={
        rest?.showsHorizontalScrollIndicator ?? false
      }
      showsVerticalScrollIndicator={rest?.showsVerticalScrollIndicator ?? false}
      scrollEnabled={!shouldShowSkeleton}
      data={finalData}
      renderItem={finalItemToRender}
    />
  );
}
