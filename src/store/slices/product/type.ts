import type { Product } from '@types';
import type { AsyncState } from '../type';

export interface ProductState {
  list: AsyncState & {
    products: Product[];
    total: number;
    skip: number;
  };
  details: AsyncState & {
    product: Product | null;
  };
  categories: AsyncState & {
    items: string[];
    selectedCategory: string;
  };
}
