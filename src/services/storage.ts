import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  MISSION: '@central:mission',
  ALERTS:  '@central:alerts',
} as const;

async function get<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

async function set<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // silencia erros de storage em ambiente de dev
  }
}

async function remove(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

export const storage = { get, set, remove, KEYS };