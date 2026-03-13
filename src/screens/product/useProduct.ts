import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation';
import { useAppDispatch, useAppSelector } from '@store';
import {
  fetchProductListRequest,
  fetchCategoriesRequest,
  fetchProductsByCategoryRequest,
  searchProductsRequest,
} from '../../store/slices/product';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

const getSortParams = (sortBy: SortOption) => {
  switch (sortBy) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' as const };
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' as const };
    case 'rating':
      return { sortBy: 'rating', order: 'desc' as const };
    default:
      return { sortBy: undefined, order: undefined };
  }
};

export const useProduct = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();

  const { products, isLoading, total, skip } = useAppSelector(s => s.product.list);

  const { categories } = useAppSelector(s => s.product.categories);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  useEffect(() => {
    dispatch(fetchProductListRequest(getSortParams(sortBy)));
    dispatch(fetchCategoriesRequest());
  }, []);

  const hasMore = products?.length < total;

  const onEndReached = () => {
    if (hasMore && !isLoading) dispatch(fetchProductListRequest({ ...getSortParams(sortBy), skip }));
  };

  const onCategorySelect = (category: string) => {
    setSelectedCategory(category);
    category === ''
      ? dispatch(fetchProductListRequest(getSortParams(sortBy)))
      : dispatch(fetchProductsByCategoryRequest(category));
  };

  const onSearch = (text: string) => {
    setSearchText(text);
    setSortBy('default');
    if (text?.trim()) {
      dispatch(searchProductsRequest(text.trim()));
    } else if (selectedCategory) {
      dispatch(fetchProductsByCategoryRequest(selectedCategory));
    } else {
      dispatch(fetchProductListRequest(getSortParams(sortBy)));
    }
  };

  const onSortChange = (sort: SortOption) => {
    setSortBy(sort);
    dispatch(fetchProductListRequest(getSortParams(sort)));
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
