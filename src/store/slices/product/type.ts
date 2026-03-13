import type { Product } from '@types';
import type { AsyncState } from '../type';

export interface ProductState {
  list: AsyncState & {
    data: Product[];
    total: number;
    skip: number;
  };
  details: AsyncState & {
    data: Product | null;
  };
  categories: AsyncState & {
    data: string[];
    selected: string;
  };
  search: {
    query: string;
    sortBy: 'default' | 'price-asc' | 'price-desc' | 'rating';
  };
}
