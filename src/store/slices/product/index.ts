import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductListResponse } from '@types';
import { initialState } from './const';

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    fetchProductListRequest: (state, _action: PayloadAction<{ sortBy: string }>) => {
      state.list.isLoading = true;
      state.list.error = '';
      state.list.products = [];
      state.list.skip = 0;
      state.list.total = 0;
    },
    fetchProductListSuccess: (
      state,
      action: PayloadAction<ProductListResponse>,
    ) => {
      state.list.isLoading = false;
      state.list.products = action.payload.products;
      state.list.total = action.payload.total;
      state.list.skip = action.payload.skip + action.payload.products.length;
      state.list.error = '';
    },
    fetchProductListFailure: (state, action: PayloadAction<string>) => {
      state.list.isLoading = false;
      state.list.error = action.payload;
    },

    loadMoreProductsRequest: (state, _action: PayloadAction<{ sortBy: string }>) => {
      state.list.isLoading = true;
    },
    loadMoreProductsSuccess: (
      state,
      action: PayloadAction<ProductListResponse>,
    ) => {
      state.list.isLoading = false;
      state.list.products = [...state.list.products, ...action.payload.products];
      state.list.skip = action.payload.skip + action.payload.products.length;
      state.list.error = '';
    },

    fetchProductDetailsRequest: (state, _action: PayloadAction<number>) => {
      state.details.isLoading = true;
      state.details.error = '';
      state.details.product = null;
    },
    fetchProductDetailsSuccess: (state, action: PayloadAction<Product>) => {
      state.details.isLoading = false;
      state.details.product = action.payload;
      state.details.error = '';
    },
    fetchProductDetailsFailure: (state, action: PayloadAction<string>) => {
      state.details.isLoading = false;
      state.details.error = action.payload;
    },

    fetchCategoriesRequest: state => {
      state.categories.isLoading = true;
      state.categories.error = '';
    },
    fetchCategoriesSuccess: (state, action: PayloadAction<string[]>) => {
      state.categories.isLoading = false;
      state.categories.items = action.payload;
      state.categories.error = '';
    },
    fetchCategoriesFailure: (state, action: PayloadAction<string>) => {
      state.categories.isLoading = false;
      state.categories.error = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.categories.selectedCategory = action.payload;
    },

    fetchProductsByCategoryRequest: (state, _action: PayloadAction<string>) => {
      state.list.isLoading = true;
      state.list.error = '';
      state.list.products = [];
      state.list.skip = 0;
      state.list.total = 0;
    },

    searchProductsRequest: (state, _action: PayloadAction<string>) => {
      state.list.isLoading = true;
      state.list.error = '';
      state.list.products = [];
      state.list.skip = 0;
      state.list.total = 0;
    },

    clearProductDetails: state => {
      state.details = initialState.details;
    },
  },
});

export const {
  fetchProductListRequest,
  fetchProductListSuccess,
  fetchProductListFailure,
  loadMoreProductsRequest,
  loadMoreProductsSuccess,
  fetchProductDetailsRequest,
  fetchProductDetailsSuccess,
  fetchProductDetailsFailure,
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  setSelectedCategory,
  fetchProductsByCategoryRequest,
  searchProductsRequest,
  clearProductDetails,
} = productSlice.actions;

export default productSlice.reducer;
