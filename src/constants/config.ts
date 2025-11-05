export const CONFIG = {
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION_MS: 15 * 60 * 1000,
  FORM_AUTO_SAVE_INTERVAL_MS: 2000,

  STORAGE_KEYS: {
    PARTIAL_FORM_DATA: '@AccountSetupApp:partialFormData',
    FAILED_ATTEMPTS: '@AccountSetupApp:failedAttempts',
    USER_CREDENTIALS: 'userCredentials',
    USER_SESSION: 'userSession',
    THEME: '@AccountSetupApp:theme',
  },

  KEYBOARD: {
    BEHAVIOR: 'padding' as const,
    VERTICAL_OFFSET: 100,
  },
};
