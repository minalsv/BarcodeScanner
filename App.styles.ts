/**
* Expo App Styles — Responsive
*/

import { StyleSheet } from 'react-native';
import { Colors } from './src/styles/colors';

type Size = { width: number; height: number };

const guidelineBaseWidth = 375;   // iPhone 11/12-ish
const guidelineBaseHeight = 812;  // iPhone X height

// Scale helpers (no extra libs)
const scale = (size: number, width: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number, height: number) => (height / guidelineBaseHeight) * size;
// A moderated scale that doesn’t blow up on tablets
const moderateScale = (size: number, width: number, factor = 0.5) =>
size + (scale(size, width) - size) * factor;

export const createStyles = ({ width, height }: Size) => {
  const isLandscape = width > height;
  const shortest = Math.min(width, height);
  const isTablet = shortest >= 600;

  // Typography
  const titleSize = isTablet ? moderateScale(34, width, 0.4) : moderateScale(32, width, 0.6);
  const subtitleSize = isTablet ? moderateScale(18, width, 0.4) : moderateScale(16, width, 0.6);
  const resultDataSize = isTablet ? moderateScale(18, width, 0.4) : moderateScale(16, width, 0.6);
  const buttonTextSize = isTablet ? moderateScale(20, width, 0.4) : moderateScale(18, width, 0.6);

  // Spacing
  const basePad = moderateScale(20, width, 0.6);
  const cardPad = moderateScale(24, width, 0.6);
  const vGapLg = verticalScale(30, height);
  const vGapMd = verticalScale(12, height);

  // Layout constraints
  const contentMaxWidth = isTablet ? Math.min(720, Math.floor(width * 0.9)) : Math.min(480, Math.floor(width * 0.95));
  const cardMaxWidth = isTablet ? Math.min(680, Math.floor(width * 0.9)) : Math.min(460, Math.floor(width * 0.95));
  const buttonMaxWidth = isTablet ? Math.min(520, Math.floor(width * 0.9)) : Math.min(420, Math.floor(width * 0.95));

  // Visuals
  const radiusLg = moderateScale(16, width, 0.5);
  const radiusPill = Math.max(22, moderateScale(25, width, 0.5));

  // Shadows (iOS) / Elevation (Android): keep values moderate so they scale nicely
  const iosShadow = {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  };

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },

    content: {
      flex: 1,
      alignSelf: 'center',
      width: '100%',
      maxWidth: contentMaxWidth,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: basePad,
      paddingVertical: isLandscape ? basePad * 0.8 : basePad * 1.2,
    },

    title: {
      fontSize: titleSize,
      lineHeight: Math.round(titleSize * 1.18),
      fontWeight: 'bold',
      color: Colors.black,
      marginBottom: vGapMd * 0.7,
      textAlign: 'center',
      width: '100%',
    },

    subtitle: {
      fontSize: subtitleSize,
      lineHeight: Math.round(subtitleSize * 1.35),
      color: Colors.gray600,
      marginBottom: vGapLg + vGapMd,
      textAlign: 'center',
      width: '100%',
    },

    resultContainer: {
      backgroundColor: Colors.white,
      padding: cardPad,
      borderRadius: radiusLg,
      marginBottom: vGapLg,
      width: '100%',
      maxWidth: cardMaxWidth,
      alignItems: 'center',
      ...iosShadow,
      elevation: 4,
    },

    resultLabel: {
      fontSize: Math.max(14, moderateScale(16, width, 0.5)),
      fontWeight: '600',
      color: Colors.gray600,
      marginBottom: vGapMd,
    },

    resultType: {
      fontSize: Math.max(12, moderateScale(14, width, 0.5)),
      color: Colors.primary,
      fontWeight: '500',
      marginBottom: vGapMd,
      textTransform: 'uppercase',
      backgroundColor: Colors.gray100,
      paddingHorizontal: Math.max(10, moderateScale(12, width, 0.5)),
      paddingVertical: Math.max(3, moderateScale(4, width, 0.5)),
      borderRadius: Math.max(10, moderateScale(12, width, 0.5)),
    },

    resultData: {
      fontSize: resultDataSize,
      lineHeight: Math.round(resultDataSize * 1.35),
      color: Colors.black,
      textAlign: 'center',
      // cross-platform monospace mapping
      fontFamily:
        // @ts-ignore RN platform family list (fallbacks separated by commas are supported in RN)
        (global as any)?.Platform?.OS === 'ios' ? 'Menlo' : 'monospace',
      backgroundColor: Colors.gray100,
      padding: Math.max(12, moderateScale(16, width, 0.5)),
      borderRadius: Math.max(10, moderateScale(12, width, 0.5)),
      width: '100%',
      borderLeftWidth: Math.max(3, Math.round(moderateScale(4, width, 0.5))),
      borderLeftColor: Colors.primary,
    },

    scanButton: {
      backgroundColor: Colors.primary,
      alignSelf: 'stretch',
      width: '100%',
      maxWidth: buttonMaxWidth,
      paddingHorizontal: Math.max(20, moderateScale(32, width, 0.5)),
      paddingVertical: Math.max(12, moderateScale(16, width, 0.5)),
      minHeight: Math.max(44, moderateScale(48, width, 0.5)),
      borderRadius: radiusPill,
      ...iosShadow,
      shadowColor: Colors.primary,
      elevation: 6,
    },

    scanButtonText: {
      color: Colors.white,
      fontSize: buttonTextSize,
      fontWeight: 'bold',
      textAlign: 'center',
    },
  });
};
