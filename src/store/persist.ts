import { Storage } from 'redux-persist';
import { createMMKV } from 'react-native-mmkv';

const mmkv = createMMKV({ id: 'redux-persist-storage' });

export const reduxPersistStorage: Storage = {
  setItem: (key: string, value: string) => {
    mmkv.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = mmkv.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string) => {
    mmkv.remove(key);
    return Promise.resolve();
  },
};
