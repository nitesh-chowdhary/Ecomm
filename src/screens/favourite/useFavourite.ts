import { useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '@store';
import { removeFromFavourites } from '../../store/slices/favourite';
import { addToCart } from '../../store/slices/cart';
import type { Product } from '@types';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

export const useFavourite = () => {
  const dispatch = useAppDispatch();
  const favourites = useAppSelector(s => s.favourite.items);
  const cartItems = useAppSelector(s => s.cart.items);

  const [searchText, setSearchText] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [visibleCount, setVisibleCount] = useState(10);

  const filterBySearch = (list: Product[]) => {
    if (!searchText?.trim()) return list;
    const q = searchText?.toLowerCase();
    return list?.filter(
      p =>
        p.title?.toLowerCase()?.includes(q) ||
        (p?.brand && p?.brand?.toLowerCase()?.includes(q)),
    );
  };

  const sortProducts = (list: Product[]) => {
    if (sortBy === 'default') return list;
    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  };

  const processedItems = useMemo(
    () => sortProducts(filterBySearch(favourites)),
    [favourites, searchText, sortBy],
  );

  const visibleItems = processedItems.slice(0, visibleCount);

  const onEndReached = () => {
    if (visibleCount < processedItems.length) {
      setVisibleCount(prev => Math.min(prev + 10, processedItems.length));
    }
  };

  const onRemove = (id: number) => dispatch(removeFromFavourites(id));

  const isInCart = (id: number) => cartItems.some(i => i.product.id === id);

  const onAddToCart = (product: Product) => {
    if (isInCart(product.id)) return;
    if (product.stock <= 0) {
      Alert.alert('Out of Stock', 'This product is currently unavailable.');
      return;
    }
    dispatch(addToCart(product));
  };

  const onSearch = (text: string) => {
    setSearchText(text);
    setSortBy('default');
    setVisibleCount(10);
  };

  const onSortChange = (sort: SortOption) => setSortBy(sort);

  return {
    items: visibleItems,
    totalCount: favourites.length,
    searchText,
    sortBy,
    onSearch,
    onSortChange,
    onRemove,
    onAddToCart,
    isInCart,
    onEndReached,
  };
};
