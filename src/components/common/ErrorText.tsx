import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { COLORS } from '@constants/colors';
import { responsive } from '@utils/responsive';

interface ErrorTextProps {
  message?: string;
  visible: boolean;
}

export const ErrorText: React.FC<ErrorTextProps> = ({ message, visible }) => {
  return (
    <View style={styles.errorContainer}>
      {visible && message ? (
        <Text style={styles.errorText} accessibilityRole="alert" testID="error-text">
          {message}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    minHeight: responsive.spacing.sm,
    marginTop: responsive.spacing.xs,
  },
  errorText: {
    color: COLORS.ERROR,
    fontSize: responsive.fontSizes.sm,
  },
});
