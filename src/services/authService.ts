import * as Keychain from 'react-native-keychain';
import bcrypt from 'react-native-bcrypt';
import isaac from 'isaac';
import { CONFIG } from '@constants/config';
import { storageService } from '@services/storageService';
import type { User, RegistrationFormData } from '@types';

// Configure bcrypt to use Isaac PRNG for React Native compatibility
// React Native doesn't have native crypto.randomBytes, so we provide a fallback
bcrypt.setRandomFallback((len: number) => {
  const buf = new Uint8Array(len);
  return buf.map(() => Math.floor(isaac.random() * 256));
});

const SALT_ROUNDS = 10;

export const authService = {
  async register(userData: RegistrationFormData): Promise<void> {
    try {
      // Check if email already exists
      const existingUser = await Keychain.getGenericPassword({
        service: CONFIG.STORAGE_KEYS.USER_CREDENTIALS,
      });

      if (existingUser) {
        const storedUser = JSON.parse(existingUser.password);
        if (storedUser.email === userData.email) {
          throw new Error('Email already registered');
        }
      }

      // Hash password using bcrypt before storing
      // Wrapping callback-based bcrypt.hash in Promise for async/await usage
      const hashedPassword = await new Promise<string>((resolve, reject) => {
        bcrypt.hash(userData.password, SALT_ROUNDS, (err: Error | undefined, hash: string) => {
          if (err) {
            reject(err);
          } else {
            resolve(hash);
          }
        });
      });

      const userCredentials = {
        email: userData.email,
        password: hashedPassword,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phoneNumber: userData.phoneNumber,
      };

      // Store credentials in Keychain (iOS) or Keystore (Android) for security
      await Keychain.setGenericPassword(userData.email, JSON.stringify(userCredentials), {
        service: CONFIG.STORAGE_KEYS.USER_CREDENTIALS,
      });

      // Clear any partially saved form data after successful registration
      await storageService.clearPartialFormData();
    } catch (error) {
      console.error('Registration failed:', error);
      if (error instanceof Error && error.message === 'Email already registered') {
        throw error;
      }
      throw new Error('Failed to register user');
    }
  },

  async login(email: string, password: string): Promise<User> {
    try {
      // Retrieve stored credentials from secure storage
      const credentials = await Keychain.getGenericPassword({
        service: CONFIG.STORAGE_KEYS.USER_CREDENTIALS,
      });

      if (!credentials) {
        throw new Error('No user found');
      }

      const storedUser = JSON.parse(credentials.password);

      if (storedUser.email !== email) {
        throw new Error('Invalid credentials');
      }

      // Compare provided password with stored hash using bcrypt
      const isPasswordValid = await new Promise<boolean>((resolve, reject) => {
        bcrypt.compare(password, storedUser.password, (err: Error | undefined, result: boolean) => {
          if (err) {
            reject(err);
          } else {
            resolve(result);
          }
        });
      });

      if (!isPasswordValid) {
        throw new Error('Invalid credentials');
      }

      // Create session data (without password) for active session storage
      const sessionData = {
        email: storedUser.email,
        firstName: storedUser.firstName,
        lastName: storedUser.lastName,
        phoneNumber: storedUser.phoneNumber,
      };

      // Store session separately for quick access across app restarts
      await Keychain.setGenericPassword(email, JSON.stringify(sessionData), {
        service: CONFIG.STORAGE_KEYS.USER_SESSION,
      });

      // Reset failed login attempts on successful login
      await storageService.clearFailedAttempts();

      return sessionData;
    } catch (error) {
      // Increment failed attempts counter for lockout mechanism
      await this.incrementFailedAttempts();
      console.error('Login failed:', error);
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      await Keychain.resetGenericPassword({
        service: CONFIG.STORAGE_KEYS.USER_SESSION,
      });
      await storageService.clearFailedAttempts();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const credentials = await Keychain.getGenericPassword({
        service: CONFIG.STORAGE_KEYS.USER_SESSION,
      });

      if (!credentials) {
        return null;
      }

      return JSON.parse(credentials.password);
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  },

  async incrementFailedAttempts(): Promise<number> {
    try {
      const attempts = await storageService.getFailedAttempts();
      const newCount = (attempts?.count || 0) + 1;

      await storageService.saveFailedAttempts({
        count: newCount,
        lastAttempt: Date.now(),
      });

      return newCount;
    } catch (error) {
      console.error('Failed to increment failed attempts:', error);
      return 0;
    }
  },

  async getFailedAttempts(): Promise<number> {
    try {
      const attempts = await storageService.getFailedAttempts();

      if (!attempts) {
        return 0;
      }

      const lockoutExpired = Date.now() - attempts.lastAttempt > CONFIG.LOCKOUT_DURATION_MS;

      // Auto-clear expired lockout to allow login again after lockout duration
      if (lockoutExpired && attempts.count >= CONFIG.MAX_LOGIN_ATTEMPTS) {
        await storageService.clearFailedAttempts();
        return 0;
      }

      return attempts.count;
    } catch (error) {
      console.error('Failed to get failed attempts:', error);
      return 0;
    }
  },

  async isAccountLocked(): Promise<boolean> {
    try {
      const attempts = await storageService.getFailedAttempts();

      if (!attempts || attempts.count < CONFIG.MAX_LOGIN_ATTEMPTS) {
        return false;
      }

      const lockoutExpired = Date.now() - attempts.lastAttempt > CONFIG.LOCKOUT_DURATION_MS;

      // Clear lockout if duration has passed
      if (lockoutExpired) {
        await storageService.clearFailedAttempts();
        return false;
      }

      return true;
    } catch (error) {
      console.error('Failed to check account lock status:', error);
      return false;
    }
  },

  async clearFailedAttempts(): Promise<void> {
    await storageService.clearFailedAttempts();
  },
};
