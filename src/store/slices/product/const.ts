import { defaultAsync } from '../const';
import type { ProductState } from './type';

export const initialState: ProductState = {
  list: {
    ...defaultAsync,
    products: [],
    total: 0,
    skip: 0,
  },
  details: {
    ...defaultAsync,
    product: null,
  },
  categories: {
    ...defaultAsync,
    items: [],
    selectedCategory: '',
  },
};
