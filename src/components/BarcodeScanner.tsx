/**
 * Modern Expo Barcode Scanner for SDK 53
 */

import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { BarcodeResult, BarcodeScannerProps } from '../types/barcode';
import { styles } from './BarcodeScanner.styles';
import PermissionScreen from './PermissionScreen';

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onBarcodeScanned }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [enableTorch, setEnableTorch] = useState(false);
  const [scanned, setScanned] = useState(false);

  const handleBarCodeScanned = useCallback(
    (scanningResult: any) => {
      if (scanned) return;

      setScanned(true);

      const result: BarcodeResult = {
        type: scanningResult.type,
        data: scanningResult.data,
        bounds: scanningResult.bounds,
      };

      onBarcodeScanned(result);
    },
    [onBarcodeScanned, scanned]
  );

  const toggleFlash = useCallback(() => {
    setEnableTorch(prev => !prev);
  }, []);

  const resetScanner = useCallback(() => {
    setScanned(false);
  }, []);

  const handlePermissionRequest = useCallback(async () => {
    const result = await requestPermission();

    if (!result.granted && !result.canAskAgain) {
      Alert.alert(
        'Camera Permission Required',
        'Camera permission is permanently denied. Please enable it in your device settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
    }
  }, [requestPermission]);

  // Loading state
  if (permission === null) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Checking camera permissions...</Text>
      </View>
    );
  }

  // Permission denied
  if (!permission.granted) {
    return <PermissionScreen onRetry={handlePermissionRequest} />;
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        enableTorch={enableTorch}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: [
            'qr',
            'ean13',
            'ean8',
            'code128',
            'code39',
            'code93',
            'codabar',
            'datamatrix',
            'pdf417',
          ],
        }}
      />

      <View style={styles.overlay}>
        <View style={styles.topOverlay} />

        <View style={styles.middleRow}>
          <View style={styles.sideOverlay} />
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />

            {scanned && (
              <View style={styles.successIndicator}>
                <Text style={styles.successText}>✓</Text>
              </View>
            )}
          </View>
          <View style={styles.sideOverlay} />
        </View>

        <View style={styles.bottomOverlay}>
          <Text style={styles.instructionText}>
            {scanned ? 'Barcode detected!' : 'Point camera at barcode'}
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, enableTorch && styles.activeButton]}
              onPress={toggleFlash}
              accessibilityRole="button"
              accessibilityLabel="Toggle flashlight"
            >
              <Text style={styles.buttonText}>
                {enableTorch ? '🔦 ON' : '💡 Flash'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={resetScanner}
              accessibilityRole="button"
              accessibilityLabel="Reset scanner"
            >
              <Text style={styles.buttonText}>🔄 Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default BarcodeScanner;