import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'chat.messages.v1';

export async function loadMessages() {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    return [];
  } catch (error) {
    console.log('Could not load saved messages:', error.message);
    return [];
  }
}

export async function saveMessages(messages) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.log('Could not save messages:', error.message);
  }
}

export async function clearMessages() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log('Could not clear messages:', error.message);
  }
}
