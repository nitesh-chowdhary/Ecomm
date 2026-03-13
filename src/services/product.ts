import { api } from './axios';

import { safeAsyncApi } from '@utils';
import type { Product, ProductListResponse } from '@types';

export const getProductList = (
  limit = 10,
  skip = 0,
  sortBy?: string,
  order?: 'asc' | 'desc',
) => {
  let url = `/products?limit=${limit}&skip=${skip}`;
  if (sortBy) {
    url += `&sortBy=${sortBy}&order=${order}`;
  }
  return safeAsyncApi<ProductListResponse>(api.get(url));
};

export const getProductDetails = (id: number) => {
  return safeAsyncApi<Product>(api.get(`/products/${id}`));
};

export const searchProducts = (query: string) => {
  return safeAsyncApi<ProductListResponse>(
    api.get(`/products/search?q=${query}`),
  );
};

export const getProductCategories = () => {
  return safeAsyncApi<string[]>(api.get('/products/category-list'));
};

export const getProductsByCategory = (category: string) => {
  return safeAsyncApi<ProductListResponse>(
    api.get(`/products/category/${category}`),
  );
};
