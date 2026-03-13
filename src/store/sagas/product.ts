import { call, put, select, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
  getProductList,
  getProductDetails,
  searchProducts,
  getProductCategories,
  getProductsByCategory,
} from '@services';
import type { ApiResult, Product, ProductListResponse } from '@types';
import {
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
  fetchProductsByCategoryRequest,
  searchProductsRequest,
  setSortBy,
} from '../slices/product';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

const getSortParams = (sortBy: SortOption) => {
  switch (sortBy) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' as const };
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' as const };
    case 'rating':
      return { sortBy: 'rating', order: 'desc' as const };
    default:
      return { sortBy: undefined, order: undefined };
  }
};

function* productListSaga() {
  try {
    const sort: SortOption = yield select((s: any) => s.product.search.sortBy);
    const { sortBy: field, order } = getSortParams(sort);
    const response: ApiResult<ProductListResponse> = yield call(
      getProductList,
      10,
      0,
      field,
      order,
    );
    if (response.success) {
      yield put(fetchProductListSuccess(response.data));
    } else {
      yield put(fetchProductListFailure(response.error.message));
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch products';
    yield put(fetchProductListFailure(message));
  }
}

function* loadMoreProductsSaga() {
  try {
    const { skip }: { skip: number } = yield select((s: any) => s.product.list);
    const sort: SortOption = yield select((s: any) => s.product.search.sortBy);
    const { sortBy: field, order } = getSortParams(sort);
    const response: ApiResult<ProductListResponse> = yield call(
      getProductList,
      10,
      skip,
      field,
      order,
    );
    if (response.success) {
      yield put(loadMoreProductsSuccess(response.data));
    } else {
      yield put(fetchProductListFailure(response.error.message));
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to load more products';
    yield put(fetchProductListFailure(message));
  }
}

function* productDetailsSaga(action: PayloadAction<number>) {
  try {
    const response: ApiResult<Product> = yield call(
      getProductDetails,
      action.payload,
    );
    if (response.success) {
      yield put(fetchProductDetailsSuccess(response.data));
    } else {
      yield put(fetchProductDetailsFailure(response.error.message));
    }
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to fetch product details';
    yield put(fetchProductDetailsFailure(message));
  }
}

function* categoriesSaga() {
  try {
    const response: ApiResult<string[]> = yield call(getProductCategories);
    if (response.success) {
      yield put(fetchCategoriesSuccess(response.data));
    } else {
      yield put(fetchCategoriesFailure(response.error.message));
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch categories';
    yield put(fetchCategoriesFailure(message));
  }
}

function* productsByCategorySaga(action: PayloadAction<string>) {
  try {
    const response: ApiResult<ProductListResponse> = yield call(
      getProductsByCategory,
      action.payload,
    );
    if (response.success) {
      yield put(fetchProductListSuccess(response.data));
    } else {
      yield put(fetchProductListFailure(response.error.message));
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch products';
    yield put(fetchProductListFailure(message));
  }
}

function* searchProductsSaga(action: PayloadAction<string>) {
  try {
    const response: ApiResult<ProductListResponse> = yield call(
      searchProducts,
      action.payload,
    );
    if (response.success) {
      yield put(fetchProductListSuccess(response.data));
    } else {
      yield put(fetchProductListFailure(response.error.message));
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to search products';
    yield put(fetchProductListFailure(message));
  }
}

export function* productSaga() {
  yield takeLatest(fetchProductListRequest.type, productListSaga);
  yield takeLatest(setSortBy.type, productListSaga);
  yield takeLatest(loadMoreProductsRequest.type, loadMoreProductsSaga);
  yield takeLatest(fetchProductDetailsRequest.type, productDetailsSaga);
  yield takeLatest(fetchCategoriesRequest.type, categoriesSaga);
  yield takeLatest(fetchProductsByCategoryRequest.type, productsByCategorySaga);
  yield takeLatest(searchProductsRequest.type, searchProductsSaga);
}
