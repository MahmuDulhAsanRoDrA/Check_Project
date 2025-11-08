// Platform-agnostic storage implementation
import { Platform } from 'react-native';

console.log('💾 storage.ts: Loading, Platform.OS =', Platform.OS);

interface Storage {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
}

// Web storage implementation using localStorage
const webStorage: Storage = {
  getItem: async (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Error getting item from localStorage:', error);
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Error setting item in localStorage:', error);
    }
  },
  removeItem: async (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing item from localStorage:', error);
    }
  },
};

// Native storage implementation using AsyncStorage
let nativeStorage: Storage | null = null;

const getNativeStorage = async (): Promise<Storage> => {
  if (nativeStorage) return nativeStorage;
  
  try {
    const AsyncStorage = await import('@react-native-async-storage/async-storage');
    nativeStorage = {
      getItem: async (key: string) => {
        try {
          return await AsyncStorage.default.getItem(key);
        } catch (error) {
          console.error('Error getting item from AsyncStorage:', error);
          return null;
        }
      },
      setItem: async (key: string, value: string) => {
        try {
          await AsyncStorage.default.setItem(key, value);
        } catch (error) {
          console.error('Error setting item in AsyncStorage:', error);
        }
      },
      removeItem: async (key: string) => {
        try {
          await AsyncStorage.default.removeItem(key);
        } catch (error) {
          console.error('Error removing item from AsyncStorage:', error);
        }
      },
    };
    return nativeStorage;
  } catch (error) {
    console.warn('AsyncStorage not available, falling back to web storage');
    return webStorage;
  }
};

// Export platform-specific storage
export const storage: Storage = Platform.OS === 'web' 
  ? webStorage 
  : {
      getItem: async (key: string) => {
        const nativeStore = await getNativeStorage();
        return nativeStore.getItem(key);
      },
      setItem: async (key: string, value: string) => {
        const nativeStore = await getNativeStorage();
        return nativeStore.setItem(key, value);
      },
      removeItem: async (key: string) => {
        const nativeStore = await getNativeStorage();
        return nativeStore.removeItem(key);
      },
    };

console.log('✅ storage.ts: Storage initialized for platform:', Platform.OS);
