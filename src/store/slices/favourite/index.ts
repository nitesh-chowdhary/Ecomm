import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@types';
import { initialState } from './const';

export const favouriteSlice = createSlice({
  name: 'favourite',
  initialState,
  reducers: {
    addToFavourites: (state, action: PayloadAction<Product>) => {
      const exists = state.items.some(i => i.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromFavourites: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    clearFavourites: () => initialState,
  },
});

export const {
  addToFavourites,
  removeFromFavourites,
  clearFavourites,
} = favouriteSlice.actions;

export default favouriteSlice.reducer;
