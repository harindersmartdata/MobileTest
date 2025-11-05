export const MESSAGES = {
  SCREEN_TITLES: {
    ACCOUNT_SETUP: 'Account setup',
    LOGIN: 'Login',
    HOME: 'Home',
    PROFILE: 'Profile',
  },

  FIELD_LABELS: {
    EMAIL_ADDRESS: 'Email Address',
    PASSWORD: 'Password',
    FIRST_NAME: 'First Name',
    LAST_NAME: 'Last Name',
    PHONE_NUMBER: 'Phone Number',
  },

  PLACEHOLDERS: {
    ENTER_EMAIL: 'Enter a email',
    ENTER_PASSWORD: 'Enter a password',
    ENTER_FIRST_NAME: 'Enter your first name',
    ENTER_LAST_NAME: 'Enter your last name',
    ENTER_PHONE: 'Enter a phone number',
  },

  BUTTON_TEXTS: {
    SAVE_START: 'Register',
    LOGIN: 'Login',
    LOGOUT: 'Logout',
    SUBMIT: 'Submit',
  },

  LINK_TEXTS: {
    ALREADY_REGISTERED: 'Already registered? Sign in here',
    NEED_ACCOUNT: 'Need an account? Register here',
  },

  SUCCESS_MESSAGES: {
    REGISTRATION_SUCCESS: 'Registration successful!',
    LOGIN_SUCCESS: 'Login successful!',
    LOGOUT_SUCCESS: 'Logged out successfully',
  },

  ERROR_MESSAGES: {
    GENERIC: 'Something went wrong. Please try again.',
    LOGIN_FAILED: 'Invalid email or password',
    ACCOUNT_LOCKED: 'Account locked due to too many failed attempts. Please try again later.',
    REGISTRATION_FAILED: 'Registration failed. Please try again.',
    EMAIL_ALREADY_REGISTERED:
      'This email is already registered. Please use a different email or login.',
  },

  INFO_MESSAGES: {
    ENCRYPTION_NOTE: 'Our server is encrypted with 128bit encryption for safety and security',
    LOADING: 'Loading...',
    FAILED_ATTEMPTS: (count: number) => `Failed attempts: ${count}/5`,
  },
};
