import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation';
import { useAppDispatch, useAppSelector } from '@store';
import {
  fetchProductListRequest,
  fetchCategoriesRequest,
  setSelectedCategory,
  fetchProductsByCategoryRequest,
  setSearchQuery,
  setSortBy,
  searchProductsRequest,
  loadMoreProductsRequest,
} from '../../store/slices/product';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

export const useProduct = () => {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();

  const {
    data: allProducts,
    isLoading,
    total,
  } = useAppSelector(s => s.product.list);

  const { data: categories, selected: selectedCategory } = useAppSelector(
    s => s.product.categories,
  );
  const { query: searchQuery, sortBy } = useAppSelector(s => s.product.search);

  useEffect(() => {
    dispatch(fetchProductListRequest());
    dispatch(fetchCategoriesRequest());
  }, []);

  const hasMore = allProducts.length < total;

  const onEndReached = () => {
    if (hasMore && !isLoading) {
      dispatch(loadMoreProductsRequest());
    }
  };

  const onCategorySelect = (category: string) => {
    dispatch(setSelectedCategory(category));
    if (category === '') {
      dispatch(fetchProductListRequest());
    } else {
      dispatch(fetchProductsByCategoryRequest(category));
    }
  };

  const onSearch = (text: string) => {
    dispatch(setSearchQuery(text));
    if (text.trim()) {
      dispatch(searchProductsRequest(text.trim()));
    } else if (selectedCategory) {
      dispatch(fetchProductsByCategoryRequest(selectedCategory));
    } else {
      dispatch(fetchProductListRequest());
    }
  };

  const onSortChange = (sort: SortOption) => {
    dispatch(setSortBy(sort));
  };

  const onProductPress = (id: number) => {
    navigation.navigate('ProductDetails', { id });
  };

  return {
    products: allProducts,
    isLoading,
    categories,
    selectedCategory,
    searchQuery,
    sortBy,
    onCategorySelect,
    onSearch,
    onSortChange,
    onProductPress,
    onEndReached,
  };
};
