import { Platform } from 'react-native';
import { colors, fontColors } from './colors';
import { isIos } from './dimensions';

export default {
  icon: isIos ? 16 : 14,
  shadow_darkest: {
    ...Platform.select({
      android: {
        elevation: 25,
      },
      ios: {
        shadowColor: colors.DARK_GRAY,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
      },
    }),
  },
  shadow_dark: {
    ...Platform.select({
      android: {
        elevation: 25,
      },
      ios: {
        shadowColor: colors.MEDIUM_GRAY,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 2,
      },
    }),
  },
  shadow_light: {
    ...Platform.select({
      android: {
        elevation: 10,
      },
      ios: {
        shadowColor: colors.LIGHT_GRAY,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 3,
      },
    }),
  },
  text: {
    color: fontColors.DARK_GRAY,
    ...Platform.select({
      android: {
        fontFamily: 'Roboto',
        fontSize: 14,
      },
      ios: {
        fontFamily: 'Avenir',
        fontSize: 16,
      },
    }),
  },
  text_mid: {
    color: fontColors.DARK_GRAY,
    ...Platform.select({
      android: {
        fontFamily: 'Roboto',
        fontSize: 18,
      },
      ios: {
        fontFamily: 'Avenir',
        fontSize: 20,
      },
    }),
  },
};

// export const padding = {
//   button_horizon: 20,
// };

// export const margin = {
//   button_horizon: 20,
// };

// export const width = {
//   spinner_tiny: 16,
//   spinner_small: 24,
//   spinner_medium: 32,
//   spinner_large: 40,
//   spinner_giant: 56,
// };

// export const height = {
//   button_tiny: 28,
//   button_small: 38,
//   button_medium: 48,
//   button_large: 50,
//   button_giant: 60,

//   input_small: 32,
//   input_medium: 38,
//   input_large: 48,
//   input_multiline: 80,

//   spinner_tiny: 16,
//   spinner_small: 24,
//   spinner_medium: 32,
//   spinner_large: 40,
//   spinner_giant: 56,
// };

// export const baseStyle = {
//   center: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   top_navigation_accessory_left_style: {
//     position: 'absolute',
//     alignItems: 'center',
//     left: 20,
//     zIndex: 1,
//   },
//   top_navigation_accessory_right_style: {
//     position: 'absolute',
//     alignItems: 'center',
//     right: 20,
//     zIndex: 1,
//   },
// };
