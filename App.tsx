import React from 'react';
import 'react-native-gesture-handler';
import { StatusBar } from 'react-native';
import { ThemeProvider } from '@context/ThemeContext';
import { AuthProvider } from '@context/AuthContext';
import { RootNavigator } from '@navigation/RootNavigator';
import { COLORS } from '@constants/colors';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.PRIMARY} />
        <RootNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
