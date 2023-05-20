import { Dimensions, Platform, StatusBar } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { getStatusBarHeight } from 'react-native-status-bar-height';

// todo: delete STATUS_BAR_HEIGHT and uninstall react-native-status-bar-height

export const isIos = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const platformType = Platform.OS;

export const STATUS_BAR_HEIGHT: number | undefined = isIos ? getStatusBarHeight(true) : StatusBar.currentHeight;

export const DEVICE_BOTTOM_INSET = initialWindowMetrics?.insets.bottom; // includes android black bottom 3-buttons area

export const isNewIos = isIos && DEVICE_BOTTOM_INSET;

export const BOTTOM_INSET = isNewIos ? DEVICE_BOTTOM_INSET : isIos ? 12 : 20;

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = Dimensions.get('window');
