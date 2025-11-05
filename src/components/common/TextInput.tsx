import React, { forwardRef } from 'react';
import {
  View,
  Text,
  TextInput as RNTextInput,
  StyleSheet,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import { ErrorText } from '@components/common/ErrorText';
import { useTheme } from '@context/ThemeContext';
import { responsive } from '@utils/responsive';

interface CustomTextInputProps extends RNTextInputProps {
  label: string;
  error?: string;
}

export const TextInput = forwardRef<RNTextInput, CustomTextInputProps>(
  ({ label, error, style, ...props }, ref) => {
    const { colors } = useTheme();
    const hasError = Boolean(error);

    const dynamicStyles = StyleSheet.create({
      label: {
        fontSize: responsive.fontSizes.base,
        fontWeight: '500',
        color: colors.TEXT.PRIMARY,
        marginBottom: responsive.spacing.md,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
      },
      input: {
        height: responsive.scale(48),
        backgroundColor: colors.BACKGROUND.WHITE,
        borderWidth: 1,
        borderColor: colors.BORDER.DEFAULT,
        borderRadius: responsive.borderRadius.sm,
        paddingHorizontal: responsive.spacing.md,
        fontSize: responsive.fontSizes.md,
        color: colors.TEXT.PRIMARY,
      },
      inputError: {
        borderColor: colors.BORDER.ERROR,
        borderWidth: 1.5,
      },
    });

    return (
      <View style={styles.container}>
        <Text style={dynamicStyles.label}>{label}</Text>
        <RNTextInput
          ref={ref}
          style={[dynamicStyles.input, hasError && dynamicStyles.inputError, style]}
          placeholderTextColor={colors.TEXT.LIGHT}
          accessibilityLabel={label}
          accessibilityHint={props.placeholder}
          {...props}
        />
        <ErrorText message={error} visible={hasError} />
      </View>
    );
  },
);

TextInput.displayName = 'TextInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: responsive.spacing.md,
  },
});
