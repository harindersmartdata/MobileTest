import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { LoginForm } from '@components/forms/LoginForm';
import { LoadingOverlay } from '@components/common/LoadingOverlay';
import { KeyboardAwareScrollView } from '@components/common/KeyboardAwareScrollView';
import { MESSAGES } from '@constants/messages';
import { authService } from '@services/authService';
import { useTheme } from '@context/ThemeContext';
import { responsive } from '@utils/responsive';
import type { LoginScreenProps, LoginFormData } from '@types';

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation, onLogin }) => {
  const { colors } = useTheme();
  const [loading, setLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);

  const checkLockStatus = useCallback(async () => {
    try {
      const locked = await authService.isAccountLocked();
      setIsLocked(locked);

      if (!locked) {
        const attempts = await authService.getFailedAttempts();
        setFailedAttempts(attempts);
      }
    } catch (error) {
      console.error('Failed to check lock status:', error);
    }
  }, []);

  useEffect(() => {
    checkLockStatus();
  }, [checkLockStatus]);

  const handleLogin = async (data: LoginFormData) => {
    try {
      setLoading(true);
      await onLogin(data);
    } catch {
      await checkLockStatus();
      Alert.alert('Login Failed', MESSAGES.ERROR_MESSAGES.LOGIN_FAILED);
    } finally {
      setLoading(false);
    }
  };

  const navigateToRegistration = () => {
    navigation.navigate('Registration');
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.BACKGROUND.GRAY,
    },
    scrollContent: {
      flexGrow: 1,
      padding: responsive.spacing.xl,
      justifyContent: 'center',
    },
    header: {
      marginBottom: responsive.spacing.xxl,
      alignItems: 'center',
    },
    title: {
      fontSize: responsive.fontSizes.xxxl,
      fontWeight: '700',
      color: colors.TEXT.PRIMARY,
      textAlign: 'center',
    },
    formContainer: {
      backgroundColor: colors.BACKGROUND.WHITE,
      borderRadius: responsive.borderRadius.md,
      padding: responsive.spacing.xl,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: responsive.scale(2) },
      shadowOpacity: 0.1,
      shadowRadius: responsive.borderRadius.sm,
      elevation: 2,
    },
    footer: {
      marginTop: responsive.spacing.xxl,
      alignItems: 'center',
    },
    linkText: {
      color: colors.LINK,
      fontSize: responsive.fontSizes.base,
      textDecorationLine: 'underline',
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <KeyboardAwareScrollView contentContainerStyle={dynamicStyles.scrollContent}>
        <View style={dynamicStyles.header}>
          <Text style={dynamicStyles.title}>{MESSAGES.SCREEN_TITLES.LOGIN}</Text>
        </View>

        <View style={dynamicStyles.formContainer}>
          <LoginForm onSubmit={handleLogin} isLocked={isLocked} failedAttempts={failedAttempts} />
        </View>

        <View style={dynamicStyles.footer}>
          <TouchableOpacity
            onPress={navigateToRegistration}
            accessibilityRole="button"
            accessibilityLabel={MESSAGES.LINK_TEXTS.NEED_ACCOUNT}>
            <Text style={dynamicStyles.linkText}>{MESSAGES.LINK_TEXTS.NEED_ACCOUNT}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>

      <LoadingOverlay visible={loading} />
    </SafeAreaView>
  );
};
