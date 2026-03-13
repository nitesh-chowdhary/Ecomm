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

  // String
  setString(key: string, value: string): void {
    this.mmkv.set(key, value);
  }

  getString(key: string): string | undefined {
    return this.mmkv.getString(key);
  }

  // Number
  setNumber(key: string, value: number): void {
    this.mmkv.set(key, value);
  }

  getNumber(key: string): number | undefined {
    return this.mmkv.getNumber(key);
  }

  // Boolean
  setBoolean(key: string, value: boolean): void {
    this.mmkv.set(key, value);
  }

  getBoolean(key: string): boolean | undefined {
    return this.mmkv.getBoolean(key);
  }

  // Object (JSON)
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

  // Delete
  delete(key: string): boolean {
    return this.mmkv.remove(key);
  }

  // Check if key exists
  contains(key: string): boolean {
    return this.mmkv.contains(key);
  }

  // Clear all
  clearAll(): void {
    this.mmkv.clearAll();
  }

  // Get all keys
  getAllKeys(): string[] {
    return this.mmkv.getAllKeys();
  }
}

// Export singleton instance
export const storage = Storage.getInstance();

// Storage keys constants
export const STORAGE_KEYS = {
  THEME_MODE: 'theme_mode',
  USER_TOKEN: 'user_token',
  USER_DATA: 'user_data',
  ONBOARDING_COMPLETED: 'onboarding_completed',
} as const;
