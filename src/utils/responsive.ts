import { Dimensions, PixelRatio } from 'react-native';

/**
 * Responsive Design Utilities
 * Production-grade scaling for React Native applications
 * Based on standard iPhone 8 (375x667) design dimensions
 *
 * Following industry standards:
 * - Scale dimensions based on device screen size
 * - Normalize font sizes for consistent typography
 * - Ensure pixel-perfect rendering on all devices
 */

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base design dimensions (iPhone 8 / standard mobile design)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 667;

/**
 * Scale width proportionally based on device screen width
 * @param size - Size from design (px)
 * @returns Scaled size for current device
 */
export const scaleWidth = (size: number): number => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Scale height proportionally based on device screen height
 * @param size - Size from design (px)
 * @returns Scaled size for current device
 */
export const scaleHeight = (size: number): number => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

/**
 * Scale size with moderation factor (recommended for spacing)
 * Prevents extreme scaling on very large/small devices
 * @param size - Size from design (px)
 * @param factor - Moderation factor (default: 0.5)
 * @returns Moderately scaled size
 */
export const scaleModerate = (size: number, factor: number = 0.5): number => {
  return size + (scaleWidth(size) - size) * factor;
};

/**
 * Normalize font size for consistent typography across devices
 * Accounts for pixel density and screen size
 * @param size - Font size from design (px)
 * @returns Normalized font size
 */
export const normalizeFontSize = (size: number): number => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Responsive spacing utilities
 * Following 8pt grid system (industry standard)
 */
export const spacing = {
  xs: scaleModerate(4),
  sm: scaleModerate(8),
  md: scaleModerate(12),
  lg: scaleModerate(16),
  xl: scaleModerate(20),
  xxl: scaleModerate(24),
  xxxl: scaleModerate(32),
} as const;

/**
 * Responsive font sizes
 * Following typographic scale (industry standard)
 */
export const fontSizes = {
  xs: normalizeFontSize(10),
  sm: normalizeFontSize(12),
  base: normalizeFontSize(14),
  md: normalizeFontSize(16),
  lg: normalizeFontSize(18),
  xl: normalizeFontSize(20),
  xxl: normalizeFontSize(24),
  xxxl: normalizeFontSize(28),
  huge: normalizeFontSize(32),
} as const;

/**
 * Responsive border radius
 */
export const borderRadius = {
  sm: scaleModerate(4),
  md: scaleModerate(8),
  lg: scaleModerate(12),
  xl: scaleModerate(16),
  round: scaleModerate(999),
} as const;

/**
 * Device dimensions
 * Useful for conditional rendering based on screen size
 */
export const deviceDimensions = {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
  isSmallDevice: SCREEN_WIDTH < 375,
  isMediumDevice: SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414,
  isLargeDevice: SCREEN_WIDTH >= 414,
} as const;

/**
 * Helper to check if device is small (for conditional styling)
 */
export const isSmallDevice = (): boolean => SCREEN_WIDTH < 375;

/**
 * Shorthand exports for common use cases
 */
export const responsive = {
  scale: scaleModerate,
  width: scaleWidth,
  height: scaleHeight,
  font: normalizeFontSize,
  spacing,
  fontSizes,
  borderRadius,
  device: deviceDimensions,
} as const;
