export interface User {
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface RegistrationFormData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ValidationError {
  [field: string]: string | undefined;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegistrationFormData) => Promise<void>;
  logout: () => Promise<void>;
}

export interface FailedAttempts {
  count: number;
  lastAttempt: number;
}

// Re-export navigation types for centralized imports
export type {
  RootStackParamList,
  RegistrationScreenNavigationProp,
  LoginScreenNavigationProp,
  HomeScreenNavigationProp,
  RegistrationScreenProps,
  LoginScreenProps,
  HomeScreenProps,
} from './navigation';
