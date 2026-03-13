import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@navigation';
import { useAppDispatch, useAppSelector } from '@store';
import {
  fetchProductListRequest,
  fetchCategoriesRequest,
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

  const { products, isLoading, total, skip } = useAppSelector(
    s => s.product.list,
  );

  const { categories } = useAppSelector(s => s.product.categories);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const fetchProducts = (overrides?: {
    search?: string;
    category?: string;
    sortBy?: SortOption;
    skip?: number;
  }) => {
    const currentSearch = overrides?.search ?? searchText;
    const currentCategory = overrides?.category ?? selectedCategory;
    const currentSort = overrides?.sortBy ?? sortBy;
    const currentSkip = overrides?.skip;

    dispatch(
      fetchProductListRequest({
        ...getSortParams(currentSort),
        skip: currentSkip,
        search: currentSearch?.trim() || undefined,
        category: currentCategory || undefined,
      }),
    );
  };

  useEffect(() => {
    fetchProducts();
    dispatch(fetchCategoriesRequest());
  }, []);

  const hasMore = products?.length < total;

  const onEndReached = () => {
    if (hasMore && !isLoading) fetchProducts({ skip });
  };

  const onCategorySelect = (category: string) => {
    setSelectedCategory(category);
    fetchProducts({ category });
  };

  const onSearch = (text: string) => {
    setSearchText(text);
    fetchProducts({ search: text, sortBy });
  };

  const onSortChange = (sort: SortOption) => {
    setSortBy(sort);
    fetchProducts({ sortBy: sort });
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
