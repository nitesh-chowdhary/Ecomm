import type {
  FlatListProps as RNFlatListProps,
  ListRenderItem,
} from 'react-native';
import type { ReactNode } from 'react';

export interface FlatListProps<T> extends RNFlatListProps<T> {
  isLoading?: boolean;
  loadingData?: T[];
  renderLoadingItem?: ListRenderItem<T>;
  emptyListUI?: ReactNode;
  isError?: boolean;
  errorUI?: ReactNode;
  error?: Error;
  onRetry?: () => void;
}
