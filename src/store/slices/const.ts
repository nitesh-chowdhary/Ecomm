import { AsyncState } from './type';

export const defaultAsync: AsyncState = {
  isLoading: false,
  error: '',
};

export const loadingAsync: AsyncState = {
  isLoading: true,
  error: '',
};
