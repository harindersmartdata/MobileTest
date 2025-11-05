/**
 * Validation messages constants
 * Centralized location for all validation error messages
 * Following DRY principle - single source of truth
 */

export const VALIDATION_MESSAGES = {
  EMAIL: {
    REQUIRED: 'Email address is required',
    INVALID: 'Please enter a valid email address',
  },
  PASSWORD: {
    REQUIRED: 'Password is required',
    MIN_LENGTH: 'Password must be at least 8 characters',
    UPPERCASE: 'Password must contain at least one uppercase letter',
    LOWERCASE: 'Password must contain at least one lowercase letter',
    NUMBER: 'Password must contain at least one number',
    SPECIAL: 'Password must contain at least one special character (!@#$%^&*)',
  },
  FIRST_NAME: {
    REQUIRED: 'First name is required',
    MIN_LENGTH: 'First name must be at least 2 characters',
    INVALID: 'First name can only contain letters and spaces',
  },
  LAST_NAME: {
    REQUIRED: 'Last name is required',
    MIN_LENGTH: 'Last name must be at least 2 characters',
    INVALID: 'Last name can only contain letters and spaces',
  },
  PHONE: {
    REQUIRED: 'Phone number is required',
    INVALID: 'Please enter a valid 10-digit phone number',
  },
};

/**
 * Validation regex patterns
 * Centralized location for all validation patterns
 */
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: {
    UPPERCASE: /[A-Z]/,
    LOWERCASE: /[a-z]/,
    NUMBER: /[0-9]/,
    SPECIAL: /[!@#$%^&*(),.?":{}|<>]/,
  },
  NAME: /^[a-zA-Z\s]+$/,
};

/**
 * Validation constraints
 */
export const VALIDATION_CONSTRAINTS = {
  PASSWORD: {
    MIN_LENGTH: 8,
  },
  NAME: {
    MIN_LENGTH: 2,
  },
  PHONE: {
    DIGITS_REQUIRED: 10,
  },
};
