import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';
import { COLORS } from '@constants/colors';
import { responsive } from '@utils/responsive';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
}

export const Button: React.FC<ButtonProps> = ({ title, disabled, style, ...props }) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.buttonDisabled, style]}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      {...props}>
      <Text
        style={[styles.buttonText, disabled && styles.buttonTextDisabled]}
        numberOfLines={1}
        adjustsFontSizeToFit
        allowFontScaling={false}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: responsive.scale(48),
    width: '100%',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: responsive.borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsive.spacing.sm,
  },
  buttonDisabled: {
    backgroundColor: COLORS.DISABLED.BACKGROUND,
  },
  buttonText: {
    color: COLORS.TEXT.WHITE,
    fontSize: responsive.fontSizes.md,
    fontWeight: '600',
    paddingHorizontal: responsive.spacing.lg,
    textAlign: 'center',
    flexShrink: 0,
  },
  buttonTextDisabled: {
    color: COLORS.DISABLED.TEXT,
  },
});
