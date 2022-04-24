import { Dimensions, Platform, StatusBar } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { getStatusBarHeight } from 'react-native-status-bar-height';

export const isIOS = Platform.OS === 'ios';

export const STATUS_BAR_HEIGHT = isIOS ? getStatusBarHeight(true) : StatusBar.currentHeight;

export const DEVICE_BOTTOM_INSET = initialWindowMetrics?.insets.bottom; // includes android black bottom 3-buttons area

export const isNewIOS = isIOS && DEVICE_BOTTOM_INSET;

export const BOTTOM_INSET = isNewIOS ? DEVICE_BOTTOM_INSET : 20;

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = Dimensions.get('window');
