import { useMemo } from 'react';
import { Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '@store';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} from '../../store/slices/cart';
import { addToFavourites } from '../../store/slices/favourite';
import type { CartItem } from '@types';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(s => s.cart.items);
  const favCount = useAppSelector(s => s.favourite.items.length);

  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const priceBreakdown = useMemo(() => {
    let subtotal = 0;
    let totalDiscount = 0;

    cartItems.forEach(item => {
      const itemTotal = item.product.price * item.quantity;
      const discountAmount =
        itemTotal * (item.product.discountPercentage / 100);
      subtotal += itemTotal;
      totalDiscount += discountAmount;
    });

    const finalTotal = subtotal - totalDiscount;

    return { subtotal, totalDiscount, finalTotal };
  }, [cartItems]);

  const onIncrement = (id: number) => {
    const item = cartItems.find(i => i.product.id === id);
    if (item && item.quantity > item.product.stock) {
      Alert.alert('Stock Limit', `Only ${item.product.stock} items available.`);
      return;
    }
    dispatch(incrementQuantity(id));
  };

  const onDecrement = (id: number) => dispatch(decrementQuantity(id));

  const onRemove = (id: number) => dispatch(removeFromCart(id));

  const onMoveToFavourites = (item: CartItem) =>
    dispatch(addToFavourites(item.product));

  const onClearCart = () => dispatch(clearCart());

  return {
    cartItems,
    totalItems,
    favCount,
    priceBreakdown,
    onIncrement,
    onDecrement,
    onRemove,
    onMoveToFavourites,
    onClearCart,
  };
};
