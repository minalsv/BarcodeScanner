/**
* Expo Barcode Scanner Types
*/

import type { BarCodeType } from 'expo-camera';

export interface BarcodeBounds {
origin: { x: number; y: number };
size: { width: number; height: number };
}

export interface BarcodeResult {
type: BarCodeType;                 // e.g., 'qr' | 'ean13' | 'code128' ...
data: string;
bounds?: BarcodeBounds;            // commonly on iOS
cornerPoints?: Array<{ x: number; y: number }>; // commonly on Android
// timestamp?: number;             // optional if you want to add one later
}

export interface BarcodeScannerProps {
onBarcodeScanned: (result: BarcodeResult) => void;
}
