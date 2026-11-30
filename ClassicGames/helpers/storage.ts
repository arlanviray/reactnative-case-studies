import AsyncStorage from "@react-native-async-storage/async-storage";

/** Reads a JSON value, or null if it's missing or can't be read */
export const getItem = async <T>(key: string): Promise<T | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value != null ? (JSON.parse(value) as T) : null;
  } catch (error) {
    console.warn("Error getting item:", error);
    return null;
  }
};

export const setItem = async (key: string, value: unknown) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Error setting item:", error);
  }
};
