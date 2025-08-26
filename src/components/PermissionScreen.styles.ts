/**
* Expo PermissionScreen Styles — Responsive
*/

import { StyleSheet, Platform } from 'react-native';
import { Colors } from '../styles/colors';

type Size = { width: number; height: number };

const BASE_W = 375;   // iPhone 11/12-ish
const BASE_H = 812;   // iPhone X height

const scale = (n: number, w: number) => (w / BASE_W) * n;
const vscale = (n: number, h: number) => (h / BASE_H) * n;
const mscale = (n: number, w: number, f = 0.5) => n + (scale(n, w) - n) * f;

export const createPermissionStyles = ({ width, height }: Size) => {
const isLandscape = width > height;
const shortest = Math.min(width, height);
const isTablet = shortest >= 600;

// Typography & sizes
const titleSize = isTablet ? mscale(26, width, 0.4) : mscale(24, width, 0.6);
const messageSize = isTablet ? mscale(18, width, 0.4) : mscale(16, width, 0.6);
const buttonTextSize = isTablet ? mscale(18, width, 0.4) : mscale(16, width, 0.6);
const iconSize = isTablet ? mscale(80, width, 0.4) : mscale(64, width, 0.6);

// Spacing
const pad = mscale(20, width, 0.6);
const gapMd = vscale(16, height);
const gapLg = vscale(32, height);

// Width constraints
const maxTextWidth = isTablet ? Math.min(600, Math.floor(width * 0.9)) : Math.min(500, Math.floor(width * 0.95));

// Radii
const radiusPill = Math.max(22, mscale(25, width, 0.5));

const iosShadow = Platform.select({
ios: {
shadowColor: Colors.primary,
shadowOffset: { width: 0, height: 4 },
shadowOpacity: 0.12,
shadowRadius: 6,
},
default: {},
});

return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: pad,
      paddingVertical: isLandscape ? pad * 0.8 : pad * 1.2,
    },

    icon: {
      fontSize: iconSize,
      marginBottom: vscale(24, height),
      color: Colors.primary,
    },

    title: {
      fontSize: titleSize,
      lineHeight: Math.round(titleSize * 1.15),
      fontWeight: 'bold',
      color: Colors.black,
      textAlign: 'center',
      marginBottom: gapMd,
      maxWidth: maxTextWidth,
      width: '100%',
    },

    message: {
      fontSize: messageSize,
      lineHeight: Math.round(messageSize * 1.4),
      color: Colors.gray600,
      textAlign: 'center',
      marginBottom: gapLg,
      maxWidth: maxTextWidth,
      width: '100%',
    },

    button: {
      backgroundColor: Colors.primary,
      paddingHorizontal: Math.max(24, mscale(32, width, 0.5)),
      paddingVertical: Math.max(12, mscale(16, width, 0.5)),
      minHeight: Math.max(44, mscale(48, width, 0.5)),
      borderRadius: radiusPill,
      alignSelf: 'center',
      ...iosShadow,
      elevation: 6,
    },
    buttonDisabled: {
       opacity: 0.6, // dims the button when disabled
    },
    buttonText: {
      color: Colors.white,
      fontSize: buttonTextSize,
      fontWeight: 'bold',
      textAlign: 'center',
    },
  });
};
