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

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [visibleCount, setVisibleCount] = useState(10);

  const filteredAndSorted = useMemo(() => {
    let list = [...favourites];

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          (p.brand && p.brand.toLowerCase().includes(q)),
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
    }

    return list;
  }, [favourites, searchQuery, sortBy]);

  const visibleItems = useMemo(
    () => filteredAndSorted.slice(0, visibleCount),
    [filteredAndSorted, visibleCount],
  );

  const onEndReached = () => {
    if (visibleCount < filteredAndSorted.length) {
      setVisibleCount(prev => Math.min(prev + 10, filteredAndSorted.length));
    }
  };

  const onRemove = (id: number) => {
    dispatch(removeFromFavourites(id));
  };

  const isInCart = (id: number) => cartItems.some(i => i.product.id === id);

  const onAddToCart = (product: Product) => {
    if (isInCart(product.id)) return;
    if (product.stock <= 0) {
      Alert.alert('Out of Stock', 'This product is currently unavailable.');
      return;
    }
    dispatch(addToCart(product));
    Alert.alert('Added to Cart', `${product.title} added to your cart.`);
  };

  const onSearch = (text: string) => {
    setSearchQuery(text);
    setVisibleCount(10);
  };

  const onSortChange = (sort: SortOption) => {
    setSortBy(sort);
  };

  return {
    items: visibleItems,
    totalCount: favourites.length,
    searchQuery,
    sortBy,
    onSearch,
    onSortChange,
    onRemove,
    onAddToCart,
    isInCart,
    onEndReached,
  };
};
