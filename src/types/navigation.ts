import type { StackNavigationProp } from '@react-navigation/stack';

/**
 * Root Stack Parameter List
 * Defines all routes and their params in the application
 * Single source of truth for navigation types
 */
export type RootStackParamList = {
  Registration: undefined;
  Login: undefined;
  Home: undefined;
};

/**
 * Navigation prop types for each screen
 * Following DRY principle - generated from RootStackParamList
 */
export type RegistrationScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Registration'
>;

export type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

export type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

/**
 * Screen prop types
 * Type-safe props for each screen component
 */
export interface RegistrationScreenProps {
  navigation: RegistrationScreenNavigationProp;
  onRegister: (data: RegistrationFormData) => Promise<void>;
}

export interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
  onLogin: (data: LoginFormData) => Promise<void>;
}

export interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
  user: User;
  onLogout: () => void;
}

/**
 * Re-export types from main types file
 * Centralized import for navigation-related types
 */
import type { RegistrationFormData, LoginFormData, User } from './index';
export type { RegistrationFormData, LoginFormData, User };
