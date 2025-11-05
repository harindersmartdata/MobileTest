import * as Keychain from 'react-native-keychain';
import { authService } from '../../services/authService';
import { storageService } from '../../services/storageService';
import { CONFIG } from '../../constants/config';
import type { RegistrationFormData } from '../../types';

jest.mock('react-native-keychain');
jest.mock('../../services/storageService');
jest.mock('react-native-bcrypt', () => ({
  hash: (password: string, _rounds: number, callback: Function) => {
    callback(null, `hashed_${password}`);
  },
  compare: (password: string, hash: string, callback: Function) => {
    callback(null, hash === `hashed_${password}`);
  },
  setRandomFallback: jest.fn(),
}));
jest.mock('isaac', () => ({
  random: () => 0.5,
}));

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should register user with hashed password', async () => {
      const userData: RegistrationFormData = {
        email: 'test@example.com',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);
      (Keychain.setGenericPassword as jest.Mock).mockResolvedValue(true);
      (storageService.clearPartialFormData as jest.Mock).mockResolvedValue(undefined);

      await authService.register(userData);

      expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
        userData.email,
        expect.stringContaining('hashed_Password123!'),
        { service: CONFIG.STORAGE_KEYS.USER_CREDENTIALS },
      );
      expect(storageService.clearPartialFormData).toHaveBeenCalled();
    });

    it('should throw error if email already registered', async () => {
      const userData: RegistrationFormData = {
        email: 'test@example.com',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      const existingUser = {
        email: 'test@example.com',
        password: 'hashedPassword',
        firstName: 'Jane',
        lastName: 'Smith',
        phoneNumber: '(555) 555-5555',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: existingUser.email,
        password: JSON.stringify(existingUser),
      });

      await expect(authService.register(userData)).rejects.toThrow('Email already registered');
    });

    it('should throw error if registration fails', async () => {
      const userData: RegistrationFormData = {
        email: 'test@example.com',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);
      (Keychain.setGenericPassword as jest.Mock).mockRejectedValue(new Error('Keychain error'));

      await expect(authService.register(userData)).rejects.toThrow('Failed to register user');
    });
  });

  describe('login', () => {
    it('should login successfully with correct credentials', async () => {
      const mockStoredUser = {
        email: 'test@example.com',
        password: 'hashed_Password123!',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: mockStoredUser.email,
        password: JSON.stringify(mockStoredUser),
      });

      (Keychain.setGenericPassword as jest.Mock).mockResolvedValue(true);
      (storageService.clearFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      const result = await authService.login('test@example.com', 'Password123!');

      expect(result).toEqual({
        email: mockStoredUser.email,
        firstName: mockStoredUser.firstName,
        lastName: mockStoredUser.lastName,
        phoneNumber: mockStoredUser.phoneNumber,
      });
      expect(storageService.clearFailedAttempts).toHaveBeenCalled();
    });

    it('should throw error if no user found', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);

      await expect(authService.login('test@example.com', 'Password123!')).rejects.toThrow();
    });

    it('should throw error if email does not match', async () => {
      const mockStoredUser = {
        email: 'different@example.com',
        password: 'hashed_Password123!',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: mockStoredUser.email,
        password: JSON.stringify(mockStoredUser),
      });

      await expect(authService.login('test@example.com', 'Password123!')).rejects.toThrow();
    });

    it('should throw error if password does not match', async () => {
      const mockStoredUser = {
        email: 'test@example.com',
        password: 'hashed_DifferentPassword!',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: mockStoredUser.email,
        password: JSON.stringify(mockStoredUser),
      });

      await expect(authService.login('test@example.com', 'Password123!')).rejects.toThrow();
    });

    it('should increment failed attempts on login failure', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);
      (storageService.saveFailedAttempts as jest.Mock).mockResolvedValue(undefined);
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 0,
        lastAttempt: Date.now(),
      });

      await expect(authService.login('test@example.com', 'Password123!')).rejects.toThrow();

      expect(storageService.saveFailedAttempts).toHaveBeenCalled();
    });
  });

  describe('logout', () => {
    it('should clear session and failed attempts', async () => {
      (Keychain.resetGenericPassword as jest.Mock).mockResolvedValue(true);
      (storageService.clearFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      await authService.logout();

      expect(Keychain.resetGenericPassword).toHaveBeenCalledWith({
        service: CONFIG.STORAGE_KEYS.USER_SESSION,
      });
      expect(storageService.clearFailedAttempts).toHaveBeenCalled();
    });

    it('should handle logout errors gracefully', async () => {
      (Keychain.resetGenericPassword as jest.Mock).mockRejectedValue(new Error('Keychain error'));

      await authService.logout();
    });
  });

  describe('getCurrentUser', () => {
    it('should return current user from session', async () => {
      const user = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '(210) 634-1796',
      };

      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue({
        username: user.email,
        password: JSON.stringify(user),
      });

      const result = await authService.getCurrentUser();

      expect(result).toEqual(user);
      expect(Keychain.getGenericPassword).toHaveBeenCalledWith({
        service: CONFIG.STORAGE_KEYS.USER_SESSION,
      });
    });

    it('should return null if no session exists', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockResolvedValue(false);

      const result = await authService.getCurrentUser();

      expect(result).toBeNull();
    });

    it('should return null if error occurs', async () => {
      (Keychain.getGenericPassword as jest.Mock).mockRejectedValue(new Error('Error'));

      const result = await authService.getCurrentUser();

      expect(result).toBeNull();
    });
  });

  describe('incrementFailedAttempts', () => {
    it('should increment attempts from 0 to 1', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue(null);
      (storageService.saveFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      const result = await authService.incrementFailedAttempts();

      expect(result).toBe(1);
      expect(storageService.saveFailedAttempts).toHaveBeenCalledWith({
        count: 1,
        lastAttempt: expect.any(Number),
      });
    });

    it('should increment existing attempts', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 3,
        lastAttempt: Date.now(),
      });
      (storageService.saveFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      const result = await authService.incrementFailedAttempts();

      expect(result).toBe(4);
    });

    it('should return 0 on error', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockRejectedValue(new Error('Error'));

      const result = await authService.incrementFailedAttempts();

      expect(result).toBe(0);
    });
  });

  describe('getFailedAttempts', () => {
    it('should return 0 if no attempts exist', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue(null);

      const result = await authService.getFailedAttempts();

      expect(result).toBe(0);
    });

    it('should return attempt count', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 3,
        lastAttempt: Date.now(),
      });

      const result = await authService.getFailedAttempts();

      expect(result).toBe(3);
    });

    it('should clear and return 0 if lockout expired for locked account', async () => {
      const oldTimestamp = Date.now() - CONFIG.LOCKOUT_DURATION_MS - 1000;
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 5,
        lastAttempt: oldTimestamp,
      });
      (storageService.clearFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      const result = await authService.getFailedAttempts();

      expect(result).toBe(0);
      expect(storageService.clearFailedAttempts).toHaveBeenCalled();
    });

    it('should return count if lockout not expired', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 4,
        lastAttempt: Date.now(),
      });

      const result = await authService.getFailedAttempts();

      expect(result).toBe(4);
    });

    it('should return 0 on error', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockRejectedValue(new Error('Error'));

      const result = await authService.getFailedAttempts();

      expect(result).toBe(0);
    });
  });

  describe('isAccountLocked', () => {
    it('should return false if attempts below max', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 3,
        lastAttempt: Date.now(),
      });

      const result = await authService.isAccountLocked();

      expect(result).toBe(false);
    });

    it('should return false if no attempts', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue(null);

      const result = await authService.isAccountLocked();

      expect(result).toBe(false);
    });

    it('should return true if attempts at max and not expired', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 5,
        lastAttempt: Date.now(),
      });

      const result = await authService.isAccountLocked();

      expect(result).toBe(true);
    });

    it('should return false if lockout expired', async () => {
      const oldTimestamp = Date.now() - CONFIG.LOCKOUT_DURATION_MS - 1000;
      (storageService.getFailedAttempts as jest.Mock).mockResolvedValue({
        count: 5,
        lastAttempt: oldTimestamp,
      });
      (storageService.clearFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      const result = await authService.isAccountLocked();

      expect(result).toBe(false);
      expect(storageService.clearFailedAttempts).toHaveBeenCalled();
    });

    it('should return false on error', async () => {
      (storageService.getFailedAttempts as jest.Mock).mockRejectedValue(new Error('Error'));

      const result = await authService.isAccountLocked();

      expect(result).toBe(false);
    });
  });

  describe('clearFailedAttempts', () => {
    it('should call storageService clearFailedAttempts', async () => {
      (storageService.clearFailedAttempts as jest.Mock).mockResolvedValue(undefined);

      await authService.clearFailedAttempts();

      expect(storageService.clearFailedAttempts).toHaveBeenCalled();
    });
  });
});
