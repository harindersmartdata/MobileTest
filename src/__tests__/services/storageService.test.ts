import AsyncStorage from '@react-native-async-storage/async-storage';
import { storageService } from '../../services/storageService';
import { CONFIG } from '../../constants/config';
import type { RegistrationFormData, FailedAttempts } from '../../types';

jest.mock('@react-native-async-storage/async-storage');

describe('storageService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('savePartialFormData', () => {
    it('should save partial form data to AsyncStorage', async () => {
      const formData: Partial<RegistrationFormData> = {
        email: 'test@example.com',
        firstName: 'John',
      };

      await storageService.savePartialFormData(formData);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        CONFIG.STORAGE_KEYS.PARTIAL_FORM_DATA,
        JSON.stringify(formData),
      );
    });

    it('should throw error if save fails', async () => {
      (AsyncStorage.setItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      await expect(storageService.savePartialFormData({})).rejects.toThrow(
        'Failed to save form data',
      );
    });
  });

  describe('getPartialFormData', () => {
    it('should retrieve partial form data from AsyncStorage', async () => {
      const formData: Partial<RegistrationFormData> = {
        email: 'test@example.com',
        firstName: 'John',
      };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(formData));

      const result = await storageService.getPartialFormData();

      expect(result).toEqual(formData);
      expect(AsyncStorage.getItem).toHaveBeenCalledWith(CONFIG.STORAGE_KEYS.PARTIAL_FORM_DATA);
    });

    it('should return null if no data exists', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const result = await storageService.getPartialFormData();

      expect(result).toBeNull();
    });

    it('should return null if retrieval fails', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      const result = await storageService.getPartialFormData();

      expect(result).toBeNull();
    });
  });

  describe('clearPartialFormData', () => {
    it('should clear partial form data from AsyncStorage', async () => {
      await storageService.clearPartialFormData();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(CONFIG.STORAGE_KEYS.PARTIAL_FORM_DATA);
    });
  });

  describe('saveFailedAttempts', () => {
    it('should save failed attempts to AsyncStorage', async () => {
      const attempts: FailedAttempts = {
        count: 3,
        lastAttempt: Date.now(),
      };

      await storageService.saveFailedAttempts(attempts);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        CONFIG.STORAGE_KEYS.FAILED_ATTEMPTS,
        JSON.stringify(attempts),
      );
    });
  });

  describe('getFailedAttempts', () => {
    it('should retrieve failed attempts from AsyncStorage', async () => {
      const attempts: FailedAttempts = {
        count: 3,
        lastAttempt: Date.now(),
      };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(attempts));

      const result = await storageService.getFailedAttempts();

      expect(result).toEqual(attempts);
    });

    it('should return null if no attempts exist', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const result = await storageService.getFailedAttempts();

      expect(result).toBeNull();
    });
  });

  describe('clearFailedAttempts', () => {
    it('should clear failed attempts from AsyncStorage', async () => {
      await storageService.clearFailedAttempts();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(CONFIG.STORAGE_KEYS.FAILED_ATTEMPTS);
    });
  });
});
