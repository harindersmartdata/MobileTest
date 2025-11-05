import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Button } from '@components/common/Button';
import { KeyboardAwareScrollView } from '@components/common/KeyboardAwareScrollView';
import { MESSAGES } from '@constants/messages';
import { COLORS } from '@constants/colors';
import { useTheme } from '@context/ThemeContext';
import { responsive } from '@utils/responsive';
import type { HomeScreenProps } from '@types';

export const HomeScreen: React.FC<HomeScreenProps> = ({ user, onLogout }) => {
  const { colors } = useTheme();

  const dynamicStyles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.BACKGROUND.GRAY,
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
    },
    container: {
      flexGrow: 1,
      backgroundColor: colors.BACKGROUND.GRAY,
      padding: responsive.spacing.xl,
    },
    title: {
      fontSize: responsive.fontSizes.xxxl,
      fontWeight: '700',
      color: colors.TEXT.PRIMARY,
    },
    card: {
      backgroundColor: colors.BACKGROUND.WHITE,
      borderRadius: responsive.borderRadius.md,
      padding: responsive.spacing.xl,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: responsive.scale(2) },
      shadowOpacity: 0.1,
      shadowRadius: responsive.borderRadius.sm,
      elevation: 2,
      marginBottom: responsive.spacing.lg,
    },
    label: {
      fontSize: responsive.fontSizes.sm,
      fontWeight: '600',
      color: colors.TEXT.SECONDARY,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginBottom: responsive.spacing.xs,
    },
    value: {
      fontSize: responsive.fontSizes.md,
      color: colors.TEXT.PRIMARY,
    },
    divider: {
      height: 1,
      backgroundColor: colors.BORDER.LIGHT,
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: responsive.spacing.md,
    },
    settingLabel: {
      fontSize: responsive.fontSizes.md,
      color: colors.TEXT.PRIMARY,
    },
  });
  return (
    <SafeAreaView style={dynamicStyles.safeArea}>
      <StatusBar
        barStyle={colors.TEXT.PRIMARY === '#f8f9fa' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.BACKGROUND.GRAY}
      />
      <KeyboardAwareScrollView
        contentContainerStyle={dynamicStyles.container}
        enableKeyboardAvoiding={false}>
        <View style={styles.header}>
          <Text style={dynamicStyles.title}>{MESSAGES.SCREEN_TITLES.PROFILE}</Text>
        </View>

        <View style={dynamicStyles.card}>
          <View style={styles.infoRow}>
            <Text style={dynamicStyles.label}>{MESSAGES.FIELD_LABELS.FIRST_NAME}</Text>
            <Text style={dynamicStyles.value}>{user.firstName}</Text>
          </View>

          <View style={dynamicStyles.divider} />

          <View style={styles.infoRow}>
            <Text style={dynamicStyles.label}>{MESSAGES.FIELD_LABELS.LAST_NAME}</Text>
            <Text style={dynamicStyles.value}>{user.lastName}</Text>
          </View>

          <View style={dynamicStyles.divider} />

          <View style={styles.infoRow}>
            <Text style={dynamicStyles.label}>{MESSAGES.FIELD_LABELS.EMAIL_ADDRESS}</Text>
            <Text style={dynamicStyles.value}>{user.email}</Text>
          </View>

          <View style={dynamicStyles.divider} />

          <View style={styles.infoRow}>
            <Text style={dynamicStyles.label}>{MESSAGES.FIELD_LABELS.PHONE_NUMBER}</Text>
            <Text style={dynamicStyles.value}>{user.phoneNumber}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title={MESSAGES.BUTTON_TEXTS.LOGOUT}
            onPress={onLogout}
            style={styles.logoutButton}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: responsive.spacing.xxl,
    alignItems: 'center',
  },
  infoRow: {
    paddingVertical: responsive.spacing.md,
  },
  footer: {
    marginTop: responsive.spacing.xxxl,
  },
  logoutButton: {
    backgroundColor: COLORS.ERROR,
  },
});
