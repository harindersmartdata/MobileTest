module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|@react-native-async-storage|react-native-keychain|react-native-gesture-handler|react-native-screens|react-native-safe-area-context|react-native-bcrypt)/)',
  ],
};
