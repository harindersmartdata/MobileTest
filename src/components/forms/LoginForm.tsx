import React, { useRef } from 'react';
import { View, Text, StyleSheet, TextInput as RNTextInput } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { TextInput } from '@components/common/TextInput';
import { Button } from '@components/common/Button';
import { MESSAGES } from '@constants/messages';
import { COLORS } from '@constants/colors';
import { emailRules, passwordRequiredRules } from '@utils/rhfValidationRules';
import { responsive } from '@utils/responsive';
import type { LoginFormData } from '@types';

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => void | Promise<void>;
  isLocked?: boolean;
  failedAttempts?: number;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  isLocked = false,
  failedAttempts = 0,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const passwordRef = useRef<RNTextInput>(null);

  return (
    <View style={styles.container}>
      {isLocked && (
        <View style={styles.lockoutBanner}>
          <Text style={styles.lockoutText}>{MESSAGES.ERROR_MESSAGES.ACCOUNT_LOCKED}</Text>
        </View>
      )}

      {!isLocked && failedAttempts > 0 && (
        <View style={styles.attemptsBanner}>
          <Text style={styles.attemptsText}>
            {MESSAGES.INFO_MESSAGES.FAILED_ATTEMPTS(failedAttempts)}
          </Text>
        </View>
      )}

      <Controller
        control={control}
        name="email"
        rules={emailRules()}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label={MESSAGES.FIELD_LABELS.EMAIL_ADDRESS}
            placeholder={MESSAGES.PLACEHOLDERS.ENTER_EMAIL}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            editable={!isLocked}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={passwordRequiredRules()}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            ref={passwordRef}
            label={MESSAGES.FIELD_LABELS.PASSWORD}
            placeholder={MESSAGES.PLACEHOLDERS.ENTER_PASSWORD}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            editable={!isLocked}
          />
        )}
      />

      <Button
        title={MESSAGES.BUTTON_TEXTS.LOGIN}
        onPress={handleSubmit(onSubmit)}
        disabled={!isValid || isLocked}
        style={styles.submitButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  submitButton: {
    marginTop: responsive.spacing.lg,
  },
  lockoutBanner: {
    backgroundColor: COLORS.ERROR,
    padding: responsive.spacing.md,
    borderRadius: responsive.borderRadius.sm,
    marginBottom: responsive.spacing.lg,
  },
  lockoutText: {
    color: COLORS.TEXT.WHITE,
    fontSize: responsive.fontSizes.base,
    textAlign: 'center',
  },
  attemptsBanner: {
    backgroundColor: COLORS.ERROR,
    padding: responsive.spacing.md,
    borderRadius: responsive.borderRadius.sm,
    marginBottom: responsive.spacing.lg,
  },
  attemptsText: {
    color: COLORS.TEXT.WHITE,
    fontSize: responsive.fontSizes.base,
    textAlign: 'center',
  },
});
