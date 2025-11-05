import React, { useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, TextInput as RNTextInput } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { TextInput } from '@components/common/TextInput';
import { Button } from '@components/common/Button';
import { MESSAGES } from '@constants/messages';
import { CONFIG } from '@constants/config';
import {
  emailRules,
  passwordRules,
  firstNameRules,
  lastNameRules,
  phoneRules,
  formatPhone,
} from '@utils/rhfValidationRules';
import { storageService } from '@services/storageService';
import type { RegistrationFormData } from '@types';

interface RegistrationFormProps {
  onSubmit: (data: RegistrationFormData) => void | Promise<void>;
  initialData?: Partial<RegistrationFormData>;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSubmit, initialData }) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<RegistrationFormData>({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: initialData || {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phoneNumber: '',
    },
  });

  const passwordRef = useRef<RNTextInput>(null);
  const firstNameRef = useRef<RNTextInput>(null);
  const lastNameRef = useRef<RNTextInput>(null);
  const phoneRef = useRef<RNTextInput>(null);

  const formValues = watch();

  // Auto-save form data to AsyncStorage to persist partial input across app restarts
  const saveFormData = useCallback(async () => {
    try {
      await storageService.savePartialFormData(formValues);
    } catch (error) {
      console.error('Failed to auto-save form data:', error);
    }
  }, [formValues]);

  // Auto-save form on every change with debounce through useEffect dependency
  useEffect(() => {
    const interval = setInterval(saveFormData, CONFIG.FORM_AUTO_SAVE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [saveFormData]);

  const handleFormSubmit = async (data: RegistrationFormData) => {
    try {
      await onSubmit(data);
      await storageService.clearPartialFormData();
    } catch (error) {
      console.error('Form submission failed:', error);
    }
  };

  return (
    <View style={styles.container}>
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
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        rules={passwordRules()}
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
            returnKeyType="next"
            onSubmitEditing={() => firstNameRef.current?.focus()}
          />
        )}
      />

      <Controller
        control={control}
        name="firstName"
        rules={firstNameRules()}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            ref={firstNameRef}
            label={MESSAGES.FIELD_LABELS.FIRST_NAME}
            placeholder={MESSAGES.PLACEHOLDERS.ENTER_FIRST_NAME}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.firstName?.message}
            autoCapitalize="words"
            returnKeyType="next"
            onSubmitEditing={() => lastNameRef.current?.focus()}
          />
        )}
      />

      <Controller
        control={control}
        name="lastName"
        rules={lastNameRules()}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            ref={lastNameRef}
            label={MESSAGES.FIELD_LABELS.LAST_NAME}
            placeholder={MESSAGES.PLACEHOLDERS.ENTER_LAST_NAME}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.lastName?.message}
            autoCapitalize="words"
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
          />
        )}
      />

      <Controller
        control={control}
        name="phoneNumber"
        rules={phoneRules()}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            ref={phoneRef}
            label={MESSAGES.FIELD_LABELS.PHONE_NUMBER}
            placeholder={MESSAGES.PLACEHOLDERS.ENTER_PHONE}
            value={value}
            onChangeText={text => {
              const formatted = formatPhone(text);
              onChange(formatted);
            }}
            onBlur={onBlur}
            error={errors.phoneNumber?.message}
            keyboardType="phone-pad"
            returnKeyType="done"
            maxLength={14}
          />
        )}
      />

      <Button
        title={MESSAGES.BUTTON_TEXTS.SAVE_START}
        onPress={handleSubmit(handleFormSubmit)}
        disabled={!isValid}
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
    marginTop: 16,
  },
});
