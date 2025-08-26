/**
 * Expo Permission Screen Component (responsive)
 */

import React, { useCallback, useMemo, useState } from 'react';
import { Text, TouchableOpacity, ActivityIndicator, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createPermissionStyles } from './PermissionScreen.styles';

interface PermissionScreenProps {
  onRetry: () => Promise<void>;
}

const PermissionScreen: React.FC<PermissionScreenProps> = ({ onRetry }) => {
  const { width, height } = useWindowDimensions();
  const styles = useMemo(() => createPermissionStyles({ width, height }), [width, height]);

  const [submitting, setSubmitting] = useState(false);

  const handleRetry = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await onRetry();
    } finally {
      setSubmitting(false);
    }
  }, [onRetry, submitting]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Text style={styles.icon} accessibilityRole="image" accessibilityLabel="Camera icon">
        📷
      </Text>

      <Text style={styles.title} accessibilityRole="header">
        Camera Permission Required
      </Text>

      <Text style={styles.message}>
        This app needs camera access to scan barcodes and QR codes.
        You can grant access now or later from system settings.
      </Text>

      <TouchableOpacity
        style={[styles.button, submitting && styles.buttonDisabled]}
        onPress={handleRetry}
        accessibilityRole="button"
        accessibilityLabel="Grant camera permission"
        disabled={submitting}
      >
      {submitting ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Text style={styles.buttonText}>Grant Permission</Text>
      )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default PermissionScreen;
