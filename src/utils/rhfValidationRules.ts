import {
  VALIDATION_MESSAGES,
  VALIDATION_PATTERNS,
  VALIDATION_CONSTRAINTS,
} from '@constants/validationMessages';

/**
 * Reusable React Hook Form validation rules
 * Following DRY principle - each validation rule defined once
 * Uses constants for messages and patterns (single source of truth)
 * Returns React Hook Form's native rule objects
 */

// Email validation rules for React Hook Form
export const emailRules = () => ({
  required: VALIDATION_MESSAGES.EMAIL.REQUIRED,
  pattern: {
    value: VALIDATION_PATTERNS.EMAIL,
    message: VALIDATION_MESSAGES.EMAIL.INVALID,
  },
});

// Password validation rules for React Hook Form (full validation)
export const passwordRules = () => ({
  required: VALIDATION_MESSAGES.PASSWORD.REQUIRED,
  minLength: {
    value: VALIDATION_CONSTRAINTS.PASSWORD.MIN_LENGTH,
    message: VALIDATION_MESSAGES.PASSWORD.MIN_LENGTH,
  },
  validate: {
    hasUppercase: (value: string) =>
      VALIDATION_PATTERNS.PASSWORD.UPPERCASE.test(value) || VALIDATION_MESSAGES.PASSWORD.UPPERCASE,
    hasLowercase: (value: string) =>
      VALIDATION_PATTERNS.PASSWORD.LOWERCASE.test(value) || VALIDATION_MESSAGES.PASSWORD.LOWERCASE,
    hasNumber: (value: string) =>
      VALIDATION_PATTERNS.PASSWORD.NUMBER.test(value) || VALIDATION_MESSAGES.PASSWORD.NUMBER,
    hasSpecial: (value: string) =>
      VALIDATION_PATTERNS.PASSWORD.SPECIAL.test(value) || VALIDATION_MESSAGES.PASSWORD.SPECIAL,
  },
});

// Password validation rules for login (only required check)
export const passwordRequiredRules = () => ({
  required: VALIDATION_MESSAGES.PASSWORD.REQUIRED,
});

// First name validation rules for React Hook Form
export const firstNameRules = () => ({
  required: VALIDATION_MESSAGES.FIRST_NAME.REQUIRED,
  minLength: {
    value: VALIDATION_CONSTRAINTS.NAME.MIN_LENGTH,
    message: VALIDATION_MESSAGES.FIRST_NAME.MIN_LENGTH,
  },
  pattern: {
    value: VALIDATION_PATTERNS.NAME,
    message: VALIDATION_MESSAGES.FIRST_NAME.INVALID,
  },
});

// Last name validation rules for React Hook Form
export const lastNameRules = () => ({
  required: VALIDATION_MESSAGES.LAST_NAME.REQUIRED,
  minLength: {
    value: VALIDATION_CONSTRAINTS.NAME.MIN_LENGTH,
    message: VALIDATION_MESSAGES.LAST_NAME.MIN_LENGTH,
  },
  pattern: {
    value: VALIDATION_PATTERNS.NAME,
    message: VALIDATION_MESSAGES.LAST_NAME.INVALID,
  },
});

// Phone validation rules for React Hook Form
export const phoneRules = () => ({
  required: VALIDATION_MESSAGES.PHONE.REQUIRED,
  validate: {
    validFormat: (value: string) => {
      const digits = value.replace(/\D/g, '');
      return (
        digits.length === VALIDATION_CONSTRAINTS.PHONE.DIGITS_REQUIRED ||
        VALIDATION_MESSAGES.PHONE.INVALID
      );
    },
  },
});

// Phone number formatter utility (inline formatting)
export const formatPhone = (value: string): string => {
  const digitsOnly = value.replace(/\D/g, '');
  if (digitsOnly.length === 0) return '';
  if (digitsOnly.length <= 3) {
    return digitsOnly.length === 3 ? `(${digitsOnly}` : digitsOnly;
  }
  if (digitsOnly.length <= 6) {
    return `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3)}`;
  }
  return `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3, 6)}-${digitsOnly.slice(6, 10)}`;
};
