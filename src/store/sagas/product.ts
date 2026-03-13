import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction, ActionCreatorWithPayload } from '@reduxjs/toolkit';
import {
  getProductList,
  getProductDetails,
  searchProducts,
  getProductCategories,
  getProductsByCategory,
} from '@services';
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
  fetchProductsByCategoryRequest,
  searchProductsRequest,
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
  }>,
) {
  const { sortBy, order, skip = 0 } = action.payload;
  yield* safeSaga(
    call(getProductList, 10, skip, sortBy, order),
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

function* productsByCategorySaga(action: PayloadAction<string>) {
  yield* safeSaga(
    call(getProductsByCategory, action.payload),
    fetchProductListSuccess,
    fetchProductListFailure,
    'Failed to fetch products',
  );
}

function* searchProductsSaga(action: PayloadAction<string>) {
  yield* safeSaga(
    call(searchProducts, action.payload),
    fetchProductListSuccess,
    fetchProductListFailure,
    'Failed to search products',
  );
}

export function* productSaga() {
  yield takeLatest(fetchProductListRequest.type, productListSaga);
  yield takeLatest(fetchProductDetailsRequest.type, productDetailsSaga);
  yield takeLatest(fetchCategoriesRequest.type, categoriesSaga);
  yield takeLatest(fetchProductsByCategoryRequest.type, productsByCategorySaga);
  yield takeLatest(searchProductsRequest.type, searchProductsSaga);
}
