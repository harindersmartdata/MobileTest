import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Modal } from 'react-native';
import { useTheme } from '@context/ThemeContext';
import { MESSAGES } from '@constants/messages';
import { responsive } from '@utils/responsive';

interface LoadingOverlayProps {
  visible: boolean;
  text?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  visible,
  text = MESSAGES.INFO_MESSAGES.LOADING,
}) => {
  const { colors } = useTheme();

  if (!visible) {
    return null;
  }

  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={[styles.container, { backgroundColor: colors.BACKGROUND.WHITE }]}>
          <ActivityIndicator size="large" color={colors.PRIMARY} />
          <Text style={[styles.text, { color: colors.TEXT.PRIMARY }]}>{text}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    borderRadius: responsive.borderRadius.md,
    padding: responsive.spacing.xxxl,
    alignItems: 'center',
    minWidth: responsive.scale(150),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: responsive.scale(2) },
    shadowOpacity: 0.25,
    shadowRadius: responsive.borderRadius.sm,
    elevation: 5,
  },
  text: {
    marginTop: responsive.spacing.lg,
    fontSize: responsive.fontSizes.md,
    fontWeight: '500',
  },
});
