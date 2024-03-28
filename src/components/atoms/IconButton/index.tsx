import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Icon from '../Icon';
import { ButtonTheme, ButtonType } from '@types';
import { colors, defaultStyles, isAndroid } from '@constants';

interface IconButtonProps {
  icon: string;
  buttonType?: ButtonType; // todo: rename to variant
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle'; // todo: rename to shape
  theme?: ButtonTheme;
  showDefaultIconColor?: boolean;
  hideColorChange?: boolean;
  isFloating?: boolean;
  isDisabled?: boolean;
  showErrorMessageOnPress?: boolean; // for buttons with 'isDisabled: true' that need to show error message when pressed
  hitSlop?: { top: number; right: number; bottom: number; left: number };
  onPress?: any;
  onLongPress?: any;
  iconSize?: number; // ! bad code
  iconStyle?: any; // ! delete if not used
  buttonStyle?: any;
  pressableStyle?: any;
  iconAnimatedStyle?: any;
  buttonAnimatedStyle?: any;
}

const IconButton = ({
  icon,
  buttonType = 'contained',
  buttonShapeType = 'rounded',
  theme = buttonType === 'contained' ? 'primary' : buttonType === 'outlined' ? 'secondary' : 'dark_gray',
  showDefaultIconColor,
  hideColorChange = false,
  isFloating = false,
  isDisabled = false,
  showErrorMessageOnPress = false, // ! naming
  hitSlop = { top: 0, right: 0, bottom: 0, left: 0 },
  onPress,
  onLongPress,
  iconSize = 24, // ! delete iconSize if not needed
  iconStyle,
  buttonStyle,
  pressableStyle,
  iconAnimatedStyle,
  buttonAnimatedStyle,
}: IconButtonProps) => {
  // console.log('⭐️ IconButton:', icon);

  return (
    <Pressable
      hitSlop={hitSlop}
      disabled={isDisabled && !showErrorMessageOnPress} // ! commented out
      onPress={onPress}
      onLongPress={onLongPress}
      style={pressableStyle}
      // ! delete
      // style={({ pressed }) => {
      //   console.log('pressed 1:', pressed);
      //   const showOpacityChange = buttonType === 'text' && !hideColorChange && !isDisabled && pressed;
      //   return [
      //     styles.default_button,
      //     styles[buttonType],
      //     styles[buttonShapeType],
      //     styles[`${buttonType}_button_${theme}`],
      //     isFloating && styles.floating,
      //     isDisabled && styles.disabled_contained_button, // todo: need more code for various types of buttons
      //     showOpacityChange && styles.pressed_button_opacity,
      //     buttonStyle,
      //     // buttonAnimatedStyle,
      //   ];
      // }}
    >
      {({ pressed }) => {
        const showOpacityChange = buttonType === 'text' && !hideColorChange && !isDisabled && pressed;
        const showColorChange = buttonType !== 'text' && !hideColorChange && !isDisabled && pressed;
        return (
          <Animated.View
            style={[
              styles.default_button,
              styles[buttonType],
              styles[buttonShapeType],
              !showDefaultIconColor && styles[`${buttonType}_button_${theme}`],
              isFloating && styles.floating,
              isDisabled && styles.disabled_contained_button, // todo: need more code for various types of buttons
              showOpacityChange && styles.pressed_button_opacity,
              buttonStyle,
              buttonAnimatedStyle,
            ]}
          >
            <View
              style={[styles.default_button_overlay, styles[buttonShapeType], showColorChange && styles.button_overlay]}
            />
            <Icon
              icon={icon}
              iconStyle={[
                styles.default_icon,
                { height: iconSize, width: iconSize },
                // styles[`${theme}_icon`],
                // buttonType === 'text' && styles.dark_gray_icon,
                !showDefaultIconColor && styles[`${buttonType}_button_icon_${theme}`],
                isDisabled && styles.disabled_icon,
                iconStyle,
                iconAnimatedStyle,
              ]}
            />
          </Animated.View>
        );
      }}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  // * default
  default_button: {
    padding: 12,
    overflow: isAndroid ? 'hidden' : 'visible', // * needed for android (overlay is square/sticking out without it)
  },
  pressed_button_opacity: {
    opacity: 0.4,
  },

  // * button types
  contained: {
    // backgroundColor: colors.PRIMARY,
  },
  outlined: {
    padding: 11, // * need this since "borderWidth: 1" takes up length as well
    borderWidth: 1,
  },
  text: {
    //
  },

  // * button shape types
  rounded: {
    borderRadius: 24,
  },
  rounded_corners: {
    borderRadius: 8,
  },
  rectangle: {
    //
  },
  // ✅
  // * contained button colors/themes
  contained_button_primary: { backgroundColor: colors.PRIMARY }, // ✅
  contained_button_secondary: { backgroundColor: colors.SECONDARY }, // ✅
  contained_button_light_yellow: { backgroundColor: colors.LIGHT_YELLOW }, // ✅
  contained_button_light_gray: { backgroundColor: colors.GRAY_LINE_1 }, // ✅
  contained_button_dark_gray: { backgroundColor: colors.DARK_GRAY }, // ✅ // ! not being used atm
  contained_button_white: { backgroundColor: colors.WHITE }, // ✅

  contained_button_icon_primary: { tintColor: colors.SECONDARY }, // ✅
  contained_button_icon_secondary: { tintColor: colors.PRIMARY }, // ✅
  contained_button_icon_light_yellow: { tintColor: colors.SECONDARY }, // ✅
  contained_button_icon_light_gray: { tintColor: colors.DARK_GRAY }, // ✅
  contained_button_icon_dark_gray: { tintColor: colors.WHITE }, // ✅
  contained_button_icon_white: { tintColor: colors.DARK_GRAY }, // ✅

  // * outlined button colors/themes
  outlined_button_primary: { borderColor: colors.PRIMARY }, // ✅ // ! not being used atm
  outlined_button_secondary: { borderColor: colors.SECONDARY }, // ✅ // ! not being used atm
  outlined_button_light_yellow: { borderColor: colors.LIGHT_YELLOW }, // ✅ // ! not being used atm
  outlined_button_light_gray: { borderColor: colors.LIGHT_GRAY }, // ✅ // ! not being used atm
  outlined_button_dark_gray: { borderColor: colors.DARK_GRAY }, // ✅ // ! not being used atm
  outlined_button_white: { borderColor: colors.WHITE }, // ✅ // ! not being used atm

  outlined_button_icon_primary: { tintColor: colors.PRIMARY }, // ✅
  outlined_button_icon_secondary: { tintColor: colors.SECONDARY }, // ✅
  outlined_button_icon_light_yellow: { tintColor: colors.LIGHT_YELLOW }, // ✅
  outlined_button_icon_light_gray: { tintColor: colors.LIGHT_GRAY }, // ✅
  outlined_button_icon_dark_gray: { tintColor: colors.DARK_GRAY }, // ✅
  outlined_button_icon_white: { tintColor: colors.WHITE }, // ✅

  // * text button colors/themes
  text_button_primary: {}, // ✅ // ! not being used atm
  text_button_secondary: {}, // ✅ // ! not being used atm
  text_button_light_yellow: {}, // ✅ // ! not being used atm
  text_button_light_gray: {}, // ✅ // ! not being used atm
  text_button_dark_gray: {}, // ✅
  text_button_white: {}, // ✅ // ! not being used atm

  text_button_icon_primary: { tintColor: colors.PRIMARY }, // ✅
  text_button_icon_secondary: { tintColor: colors.SECONDARY }, // ✅
  text_button_icon_light_yellow: { tintColor: colors.LIGHT_YELLOW }, // ✅
  text_button_icon_light_gray: { tintColor: colors.LIGHT_GRAY }, // ✅
  text_button_icon_dark_gray: { tintColor: colors.DARK_GRAY }, // ✅
  text_button_icon_white: { tintColor: colors.WHITE }, // ✅

  // * DISABLED
  disabled_contained_button: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  disabled_icon: {
    // tintColor: colors.MEDIUM_GRAY,
    tintColor: colors.LIGHT_GRAY,
  },

  // *** button overlay
  default_button_overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  button_overlay: {
    backgroundColor: colors.BLACK,
    opacity: 0.06, // 0.05, 0.06, used to be 0.12
  },

  // * default icons
  default_icon: {
    // height: 24,
    // width: 24,
    // borderColor: 'red', // ! delete
    // borderWidth: 1, // ! delete
    // backgroundColor: colors.GRAY_LINE_1, // ! delete
  },

  floating: {
    ...defaultStyles.shadow_dark,
  },
});

export default IconButton;
