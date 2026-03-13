import { defaultAsync } from '../const';
import type { ProductState } from './type';

export const initialState: ProductState = {
  list: {
    ...defaultAsync,
    data: [],
    total: 0,
    skip: 0,
  },
  details: {
    ...defaultAsync,
    data: null,
  },
  categories: {
    ...defaultAsync,
    data: [],
    selected: '',
  },
  search: {
    query: '',
    sortBy: 'default',
  },
};
