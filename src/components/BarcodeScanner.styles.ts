/**
* Expo BarcodeScanner Styles
*/

import { StyleSheet } from 'react-native';
import { Colors } from '../styles/colors';

const scanAreaSize = 250;

export const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: Colors.black,
},

loadingContainer: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
backgroundColor: Colors.background,
padding: 24,
},

loadingText: {
fontSize: 16,
color: Colors.gray600,
textAlign: 'center',
},

camera: {
flex: 1,
},

overlay: {
...StyleSheet.absoluteFillObject,
justifyContent: 'space-between',
},

// Top/bottom take up remaining space equally so the scan area stays vertically centered
topOverlay: {
flex: 1,
backgroundColor: Colors.overlay,
},

middleRow: {
flexDirection: 'row',
alignItems: 'center',
height: scanAreaSize,
},

// Sides flex equally so the scan area is horizontally centered
sideOverlay: {
flex: 1,
backgroundColor: Colors.overlay,
},

scanArea: {
width: scanAreaSize,
height: scanAreaSize,
position: 'relative',
justifyContent: 'center',
alignItems: 'center',
backgroundColor: 'transparent',
},

corner: {
position: 'absolute',
width: 20,
height: 20,
borderColor: Colors.scanArea,
borderWidth: 3,
},

topLeft: {
top: 0,
left: 0,
borderBottomWidth: 0,
borderRightWidth: 0,
},

topRight: {
top: 0,
right: 0,
borderBottomWidth: 0,
borderLeftWidth: 0,
},

bottomLeft: {
bottom: 0,
left: 0,
borderTopWidth: 0,
borderRightWidth: 0,
},

bottomRight: {
bottom: 0,
right: 0,
borderTopWidth: 0,
borderLeftWidth: 0,
},

successIndicator: {
backgroundColor: 'rgba(0, 255, 0, 0.3)',
    borderRadius: 50,
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },

  successText: {
    fontSize: 48,
    color: Colors.scanArea,
    fontWeight: 'bold',
  },

  bottomOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  instructionText: {
    color: Colors.white,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '500',
  },

  buttonContainer: {
    flexDirection: 'row',
    columnGap: 20, // RN 0.79 supports gap props; columnGap avoids TS casts
  },

  button: {
    backgroundColor: Colors.buttonOverlay,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    minWidth: 80,
    alignItems: 'center',
  },

  activeButton: {
    backgroundColor: 'rgba(0, 255, 0, 0.3)',
    borderColor: Colors.scanArea,
  },

  buttonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
