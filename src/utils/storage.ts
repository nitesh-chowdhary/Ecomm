import { createMMKV, type MMKV } from 'react-native-mmkv';

class Storage {
  private static instance: Storage;
  private mmkv: MMKV;

  private constructor() {
    this.mmkv = createMMKV({ id: 'rntemplate-storage' });
  }

  public static getInstance(): Storage {
    if (!Storage.instance) {
      Storage.instance = new Storage();
    }
    return Storage.instance;
  }

  setString(key: string, value: string): void {
    this.mmkv.set(key, value);
  }

  getString(key: string): string | undefined {
    return this.mmkv.getString(key);
  }

  setNumber(key: string, value: number): void {
    this.mmkv.set(key, value);
  }

  getNumber(key: string): number | undefined {
    return this.mmkv.getNumber(key);
  }

  setBoolean(key: string, value: boolean): void {
    this.mmkv.set(key, value);
  }

  getBoolean(key: string): boolean | undefined {
    return this.mmkv.getBoolean(key);
  }

  setObject<T>(key: string, value: T): void {
    this.mmkv.set(key, JSON.stringify(value));
  }

  getObject<T>(key: string): T | undefined {
    const value = this.mmkv.getString(key);
    if (value) {
      try {
        return JSON.parse(value) as T;
      } catch {
        return undefined;
      }
    }
    return undefined;
  }

  delete(key: string): boolean {
    return this.mmkv.remove(key);
  }

  contains(key: string): boolean {
    return this.mmkv.contains(key);
  }

  clearAll(): void {
    this.mmkv.clearAll();
  }

  getAllKeys(): string[] {
    return this.mmkv.getAllKeys();
  }
}

export const storage = Storage.getInstance();

export const STORAGE_KEYS = {
  THEME_MODE: 'theme_mode',
  USER_TOKEN: 'user_token',
  USER_DATA: 'user_data',
  ONBOARDING_COMPLETED: 'onboarding_completed',
} as const;
