import { api } from './axios';

import { safeAsyncApi } from '@utils';
import type { Product, ProductListResponse } from '@types';

export const getProductList = (params: {
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  search?: string;
  category?: string;
}) => {
  const { limit = 10, skip = 0, sortBy, order, search, category } = params;
  let endPoint = category
    ? `/products/category/${category}`
    : search
    ? '/products/search'
    : '/products';
  let url = `${endPoint}?limit=${limit}&skip=${skip}`;
  if (search) url += `&q=${search}`;
  if (sortBy) url += `&sortBy=${sortBy}&order=${order}`;
  return safeAsyncApi<ProductListResponse>(api.get(url));
};

export const getProductDetails = (id: number) => {
  return safeAsyncApi<Product>(api.get(`/products/${id}`));
};

export const getProductCategories = () => {
  return safeAsyncApi<string[]>(api.get('/products/category-list'));
};
