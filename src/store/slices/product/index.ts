import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductListResponse } from '@types';
import { initialState } from './const';

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    // Product List
    fetchProductListRequest: state => {
      state.list.isLoading = true;
      state.list.error = '';
      state.list.data = [];
      state.list.skip = 0;
      state.list.total = 0;
    },
    fetchProductListSuccess: (
      state,
      action: PayloadAction<ProductListResponse>,
    ) => {
      state.list.isLoading = false;
      state.list.data = action.payload.products;
      state.list.total = action.payload.total;
      state.list.skip = action.payload.skip + action.payload.products.length;
      state.list.error = '';
    },
    fetchProductListFailure: (state, action: PayloadAction<string>) => {
      state.list.isLoading = false;
      state.list.error = action.payload;
    },

    // Load More
    loadMoreProductsRequest: state => {
      state.list.isLoading = true;
    },
    loadMoreProductsSuccess: (
      state,
      action: PayloadAction<ProductListResponse>,
    ) => {
      state.list.isLoading = false;
      state.list.data = [...state.list.data, ...action.payload.products];
      state.list.skip = action.payload.skip + action.payload.products.length;
      state.list.error = '';
    },

    // Product Details
    fetchProductDetailsRequest: (state, _action: PayloadAction<number>) => {
      state.details.isLoading = true;
      state.details.error = '';
      state.details.data = null;
    },
    fetchProductDetailsSuccess: (state, action: PayloadAction<Product>) => {
      state.details.isLoading = false;
      state.details.data = action.payload;
      state.details.error = '';
    },
    fetchProductDetailsFailure: (state, action: PayloadAction<string>) => {
      state.details.isLoading = false;
      state.details.error = action.payload;
    },

    // Categories
    fetchCategoriesRequest: state => {
      state.categories.isLoading = true;
      state.categories.error = '';
    },
    fetchCategoriesSuccess: (state, action: PayloadAction<string[]>) => {
      state.categories.isLoading = false;
      state.categories.data = action.payload;
      state.categories.error = '';
    },
    fetchCategoriesFailure: (state, action: PayloadAction<string>) => {
      state.categories.isLoading = false;
      state.categories.error = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.categories.selected = action.payload;
    },

    // Fetch by category
    fetchProductsByCategoryRequest: (state, _action: PayloadAction<string>) => {
      state.list.isLoading = true;
      state.list.error = '';
      state.list.data = [];
      state.list.skip = 0;
      state.list.total = 0;
    },

    // Search & Sort
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.search.query = action.payload;
    },

    setSortBy: (
      state,
      action: PayloadAction<'default' | 'price-asc' | 'price-desc' | 'rating'>,
    ) => {
      state.search.sortBy = action.payload;
      state.list.isLoading = true;
      state.list.data = [];
      state.list.skip = 0;
      state.list.total = 0;
    },

    // Search
    searchProductsRequest: (state, _action: PayloadAction<string>) => {
      state.list.isLoading = true;
      state.list.error = '';
      state.list.data = [];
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
  setSearchQuery,
  setSortBy,
  searchProductsRequest,
  clearProductDetails,
} = productSlice.actions;

export default productSlice.reducer;
