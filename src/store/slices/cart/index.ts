import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@types';
import { initialState } from './const';

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const exists = state.items.some(i => i.product.id === product.id);
      if (!exists && product.stock > 0) {
        state.items.push({ product, quantity: product.minimumOrderQuantity });
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(i => i.product.id !== action.payload);
    },

    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(i => i.product.id === action.payload);
      if (item && item.quantity < item.product.stock) {
        item.quantity += 1;
      }
    },

    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(i => i.product.id === action.payload);
      if (item) {
        if (item.quantity > item.product.minimumOrderQuantity) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(
            i => i.product.id !== action.payload,
          );
        }
      }
    },

    clearCart: () => initialState,
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
