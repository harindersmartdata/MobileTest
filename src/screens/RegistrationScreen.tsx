import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { RegistrationForm } from '@components/forms/RegistrationForm';
import { LoadingOverlay } from '@components/common/LoadingOverlay';
import { KeyboardAwareScrollView } from '@components/common/KeyboardAwareScrollView';
import { MESSAGES } from '@constants/messages';
import { storageService } from '@services/storageService';
import { useTheme } from '@context/ThemeContext';
import { responsive } from '@utils/responsive';
import type { RegistrationScreenProps, RegistrationFormData } from '@types';

export const RegistrationScreen: React.FC<RegistrationScreenProps> = ({
  navigation,
  onRegister,
}) => {
  const { colors } = useTheme();
  const [loading, setLoading] = useState(false);
  const [initialData, setInitialData] = useState<Partial<RegistrationFormData>>();

  const loadSavedData = useCallback(async () => {
    try {
      const savedData = await storageService.getPartialFormData();
      if (savedData) {
        setInitialData(savedData);
      }
    } catch (error) {
      console.error('Failed to load saved form data:', error);
    }
  }, []);

  useEffect(() => {
    loadSavedData();
  }, [loadSavedData]);

  const handleRegister = async (data: RegistrationFormData) => {
    try {
      setLoading(true);
      await onRegister(data);
    } catch (error) {
      const errorMessage =
        error instanceof Error && error.message === 'Email already registered'
          ? MESSAGES.ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED
          : MESSAGES.ERROR_MESSAGES.REGISTRATION_FAILED;
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const navigateToLogin = () => {
    navigation.navigate('Login');
  };

  const dynamicStyles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.BACKGROUND.GRAY,
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
    },
    container: {
      flex: 1,
      backgroundColor: colors.BACKGROUND.GRAY,
    },
    customHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: responsive.spacing.lg,
      paddingTop: Platform.OS === 'android' ? responsive.spacing.lg : responsive.spacing.md,
      paddingBottom: responsive.spacing.md,
      backgroundColor: colors.BACKGROUND.GRAY,
      position: 'relative',
    },
    backButton: {
      position: 'absolute',
      left: responsive.spacing.lg,
      padding: responsive.spacing.sm,
    },
    headerTitle: {
      fontSize: responsive.fontSizes.xl,
      fontWeight: '600',
      color: colors.TEXT.PRIMARY,
    },
    scrollContent: {
      flexGrow: 1,
      padding: responsive.spacing.xl,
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
    <SafeAreaView style={dynamicStyles.safeArea}>
      <StatusBar
        barStyle={colors.TEXT.PRIMARY === '#f8f9fa' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.BACKGROUND.GRAY}
      />
      <View style={dynamicStyles.customHeader}>
        <TouchableOpacity
          style={dynamicStyles.backButton}
          onPress={navigateToLogin}
          accessibilityRole="button"
          accessibilityLabel="Go back to login">
          <Icon name="chevron-back" size={responsive.fontSizes.xxl} color={colors.TEXT.PRIMARY} />
        </TouchableOpacity>
        <Text style={dynamicStyles.headerTitle}>{MESSAGES.SCREEN_TITLES.ACCOUNT_SETUP}</Text>
      </View>

      <KeyboardAwareScrollView contentContainerStyle={dynamicStyles.scrollContent}>
        <View style={dynamicStyles.formContainer}>
          <RegistrationForm onSubmit={handleRegister} initialData={initialData} />
        </View>

        <View style={dynamicStyles.footer}>
          <TouchableOpacity
            onPress={navigateToLogin}
            accessibilityRole="button"
            accessibilityLabel={MESSAGES.LINK_TEXTS.ALREADY_REGISTERED}>
            <Text style={dynamicStyles.linkText}>{MESSAGES.LINK_TEXTS.ALREADY_REGISTERED}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>

      <LoadingOverlay visible={loading} />
    </SafeAreaView>
  );
};
