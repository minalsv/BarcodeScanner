import { Alert, Linking } from 'react-native';

export function promptOpenSettings() {
  Alert.alert(
    'Open Settings',
    'Camera permission is disabled. Open system settings to enable it?',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open Settings', onPress: () => Linking.openSettings() },
    ],
    { cancelable: true }
  );
}
