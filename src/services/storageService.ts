import AsyncStorage from '@react-native-async-storage/async-storage';
import { CONFIG } from '@constants/config';
import type { RegistrationFormData, FailedAttempts } from '@types';

export const storageService = {
  async savePartialFormData(data: Partial<RegistrationFormData>): Promise<void> {
    try {
      const jsonValue = JSON.stringify(data);
      await AsyncStorage.setItem(CONFIG.STORAGE_KEYS.PARTIAL_FORM_DATA, jsonValue);
    } catch (error) {
      console.error('Failed to save partial form data:', error);
      throw new Error('Failed to save form data');
    }
  },

  async getPartialFormData(): Promise<Partial<RegistrationFormData> | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(CONFIG.STORAGE_KEYS.PARTIAL_FORM_DATA);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Failed to retrieve partial form data:', error);
      return null;
    }
  },

  async clearPartialFormData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CONFIG.STORAGE_KEYS.PARTIAL_FORM_DATA);
    } catch (error) {
      console.error('Failed to clear partial form data:', error);
    }
  },

  async saveFailedAttempts(attempts: FailedAttempts): Promise<void> {
    try {
      const jsonValue = JSON.stringify(attempts);
      await AsyncStorage.setItem(CONFIG.STORAGE_KEYS.FAILED_ATTEMPTS, jsonValue);
    } catch (error) {
      console.error('Failed to save failed attempts:', error);
    }
  },

  async getFailedAttempts(): Promise<FailedAttempts | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(CONFIG.STORAGE_KEYS.FAILED_ATTEMPTS);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Failed to retrieve failed attempts:', error);
      return null;
    }
  },

  async clearFailedAttempts(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CONFIG.STORAGE_KEYS.FAILED_ATTEMPTS);
    } catch (error) {
      console.error('Failed to clear failed attempts:', error);
    }
  },
};
