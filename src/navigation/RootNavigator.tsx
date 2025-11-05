import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '@context/AuthContext';
import { RegistrationScreen } from '@screens/RegistrationScreen';
import { LoginScreen } from '@screens/LoginScreen';
import { HomeScreen } from '@screens/HomeScreen';
import { COLORS } from '@constants/colors';
import type { RootStackParamList, LoginFormData, RegistrationFormData } from '@types';

const Stack = createStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { user, isLoading, register, login, logout } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.PRIMARY,
          },
          headerTintColor: COLORS.TEXT.WHITE,
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}>
        {user ? (
          <Stack.Screen
            name="Home"
            options={{
              headerShown: false,
            }}>
            {props => <HomeScreen {...props} user={user} onLogout={logout} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Login" options={{ headerShown: false }}>
              {props => (
                <LoginScreen
                  {...props}
                  onLogin={async (data: LoginFormData) => {
                    await login(data.email, data.password);
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="Registration"
              options={{
                headerShown: false,
              }}>
              {props => (
                <RegistrationScreen
                  {...props}
                  onRegister={async (data: RegistrationFormData) => {
                    await register(data);
                  }}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND.WHITE,
  },
});
