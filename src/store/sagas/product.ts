import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction, ActionCreatorWithPayload } from '@reduxjs/toolkit';
import { getProductList, getProductDetails, getProductCategories } from '@services';
import type { ApiResult } from '@types';
import {
  fetchProductListRequest,
  fetchProductListSuccess,
  fetchProductListFailure,
  fetchProductDetailsRequest,
  fetchProductDetailsSuccess,
  fetchProductDetailsFailure,
  fetchCategoriesRequest,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
} from '../slices/product';

function* safeSaga<T>(
  apiCall: any,
  successAction: ActionCreatorWithPayload<T>,
  failureAction: ActionCreatorWithPayload<string>,
  fallbackMessage: string,
) {
  try {
    const response: ApiResult<T> = yield apiCall;
    if (response?.success) {
      yield put(successAction(response.data));
    } else {
      yield put(failureAction(response.error.message));
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : fallbackMessage;
    yield put(failureAction(message));
  }
}

function* productListSaga(
  action: PayloadAction<{
    sortBy?: string;
    order?: 'asc' | 'desc';
    skip?: number;
    search?: string;
    category?: string;
  }>,
) {
  const { skip = 0, ...rest } = action.payload;
  yield* safeSaga(
    call(getProductList, { skip, ...rest }),
    fetchProductListSuccess,
    fetchProductListFailure,
    'Failed to fetch products',
  );
}

function* productDetailsSaga(action: PayloadAction<number>) {
  yield* safeSaga(
    call(getProductDetails, action.payload),
    fetchProductDetailsSuccess,
    fetchProductDetailsFailure,
    'Failed to fetch product details',
  );
}

function* categoriesSaga() {
  yield* safeSaga(
    call(getProductCategories),
    fetchCategoriesSuccess,
    fetchCategoriesFailure,
    'Failed to fetch categories',
  );
}

export function* productSaga() {
  yield takeLatest(fetchProductListRequest.type, productListSaga);
  yield takeLatest(fetchProductDetailsRequest.type, productDetailsSaga);
  yield takeLatest(fetchCategoriesRequest.type, categoriesSaga);
}
