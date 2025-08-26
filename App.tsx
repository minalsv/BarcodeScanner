/**
 * Expo Barcode Scanner App (with react-native-safe-area-context + responsive styles)
 */

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import BarcodeScanner from './src/components/BarcodeScanner';
import { BarcodeResult } from './src/types/barcode';
import { createStyles } from './App.styles';

export default function App() {
  const { width, height } = useWindowDimensions();
  const styles = useMemo(() => createStyles({ width, height }), [width, height]);

  const [showScanner, setShowScanner] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<BarcodeResult | null>(null);

  // Prevent duplicate alerts when scanner fires rapidly
  const isProcessingRef = useRef(false);

  const handleBarcodeScanned = useCallback((result: BarcodeResult) => {
    if (isProcessingRef.current) return;
    isProcessingRef.current = true;

    setLastResult(result);
    setShowScanner(false);

    // Slight delay so the scanner view can unmount before showing the alert
    setTimeout(() => {
      Alert.alert(
        'Barcode Scanned Successfully!',
        `Type: ${result.type}\nData: ${result.data}`,
        [
          {
            text: 'OK',
            onPress: () => {
              isProcessingRef.current = false;
            },
          },
        ],
        { cancelable: true }
      );
    }, 50);
  }, []);

  const startScanning = useCallback(() => {
    isProcessingRef.current = false;
    setShowScanner(true);
  }, []);

  return (
    <SafeAreaProvider>
      {showScanner ? (
        // Camera view: edge-to-edge, but keep top safe for status notch
        <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }} edges={['top']}>
          <BarcodeScanner onBarcodeScanned={handleBarcodeScanned} />
          <StatusBar style="light" />
        </SafeAreaView>
      ) : (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
          <StatusBar style="auto" />

          <View style={styles.content}>
            <Text style={styles.title}>📱 Barcode Scanner</Text>
            <Text style={styles.subtitle}>Expo Camera Version</Text>

            {lastResult && (
              <View style={styles.resultContainer}>
                <Text style={styles.resultLabel}>✅ Last Scanned:</Text>
                <Text style={styles.resultType}>{lastResult.type}</Text>
                <Text style={styles.resultData}>{lastResult.data}</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.scanButton}
              onPress={startScanning}
              accessibilityRole="button"
              accessibilityLabel="Start barcode scanning"
              testID="scan-button"
            >
              <Text style={styles.scanButtonText}>
                📷 {lastResult ? 'Scan Another Barcode' : 'Start Scanning'}
              </Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      )}
    </SafeAreaProvider>
  );
}
