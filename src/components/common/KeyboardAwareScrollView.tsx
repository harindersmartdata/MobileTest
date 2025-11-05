import React, { ReactNode } from 'react';
import {
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  ViewStyle,
  ScrollViewProps,
} from 'react-native';
import { CONFIG } from '@constants/config';

interface KeyboardAwareScrollViewProps extends ScrollViewProps {
  children: ReactNode;
  contentContainerStyle?: ViewStyle;
  enableKeyboardAvoiding?: boolean;
}

/**
 * Reusable KeyboardAwareScrollView wrapper
 * Combines KeyboardAvoidingView and ScrollView with standard configuration
 * Follows DRY principle - single implementation used across all screens
 *
 * Features:
 * - Automatic keyboard handling on iOS
 * - Tap to dismiss keyboard
 * - No vertical scroll indicator
 * - Production-grade configuration
 *
 * @param enableKeyboardAvoiding - Enable keyboard avoiding (default: true)
 */
export const KeyboardAwareScrollView: React.FC<KeyboardAwareScrollViewProps> = ({
  children,
  contentContainerStyle,
  enableKeyboardAvoiding = true,
  ...scrollViewProps
}) => {
  const content = (
    <ScrollView
      contentContainerStyle={contentContainerStyle}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...scrollViewProps}>
      {children}
    </ScrollView>
  );

  // Wrap with KeyboardAvoidingView only if enabled
  if (enableKeyboardAvoiding) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? CONFIG.KEYBOARD.BEHAVIOR : undefined}
        keyboardVerticalOffset={CONFIG.KEYBOARD.VERTICAL_OFFSET}>
        {content}
      </KeyboardAvoidingView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
