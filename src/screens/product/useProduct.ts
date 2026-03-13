import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation';
import { useAppDispatch, useAppSelector } from '@store';
import {
  fetchProductListRequest,
  fetchCategoriesRequest,
  setSelectedCategory,
  fetchProductsByCategoryRequest,
  searchProductsRequest,
  loadMoreProductsRequest,
} from '../../store/slices/product';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

export const useProduct = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();

  const { products, isLoading, total } = useAppSelector(s => s.product.list);

  const { items: categories, selectedCategory } = useAppSelector(
    s => s.product.categories,
  );
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  useEffect(() => {
    dispatch(fetchProductListRequest({ sortBy }));
    dispatch(fetchCategoriesRequest());
  }, []);

  const hasMore = products?.length < total;

  const onEndReached = () => {
    if (hasMore && !isLoading) dispatch(loadMoreProductsRequest({ sortBy }));
  };

  const onCategorySelect = (category: string) => {
    dispatch(setSelectedCategory(category));
    category === ''
      ? dispatch(fetchProductListRequest({ sortBy }))
      : dispatch(fetchProductsByCategoryRequest(category));
  };

  const onSearch = (text: string) => {
    setSearchText(text);
    if (text?.trim()) {
      dispatch(searchProductsRequest(text.trim()));
    } else if (selectedCategory) {
      dispatch(fetchProductsByCategoryRequest(selectedCategory));
    } else {
      dispatch(fetchProductListRequest({ sortBy }));
    }
  };

  const onSortChange = (sort: SortOption) => {
    setSortBy(sort);
    dispatch(fetchProductListRequest({ sortBy: sort }));
  };

  const onProductPress = (id: number) =>
    navigation.navigate('ProductDetails', { id });

  return {
    products,
    isLoading,
    categories,
    selectedCategory,
    searchText,
    sortBy,
    onCategorySelect,
    onSearch,
    onSortChange,
    onProductPress,
    onEndReached,
  };
};
