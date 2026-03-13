import { configureStore, combineReducers } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import productReducer from './slices/product';
import cartReducer from './slices/cart';
import favouriteReducer from './slices/favourite';
import rootSaga from './sagas';
import { reduxPersistStorage } from './persist';

const sagaMiddleware = createSagaMiddleware();

const rootReducer = combineReducers({
  product: productReducer,
  cart: cartReducer,
  favourite: favouriteReducer,
});

const persistConfig = {
  key: 'root',
  storage: reduxPersistStorage,
  whitelist: ['favourite'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export { useAppDispatch, useAppSelector } from './hooks';

export default store;
