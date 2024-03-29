import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Icon from '../Icon';
import Text from '../Text';
import { ButtonTheme, ButtonType } from '@types';
import { colors, defaultStyles, fontColors, isAndroid, isIos } from '@constants';

// todo: find out why memo doesn't seem to work here (e.g. on MapContent -> when pressing 'Add a new place')
// todo: delete ButtonContent file if overkill just to prevent re-rendering (어차피 리렌더링 됨 ㅋ)
// todo (after MVP): add TouchableOpacity-like effect (currently only have TouchableHighlight-like effect)

interface ButtonProps {
  text: string;
  iconLeft?: string;
  iconRight?: string;
  buttonType?: ButtonType;
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  buttonSizeType?: 'small' | 'medium' | 'large';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
  theme?: ButtonTheme;
  showDefaultIconColor?: boolean;
  hideColorChange?: boolean;
  isFloating?: boolean;
  isDisabled?: boolean;
  numberOfLines?: number;
  showErrorMessageOnPress?: boolean; // for buttons with 'isDisabled: true' that need to show error message when pressed
  hitSlop?: { top: number; right: number; bottom: number; left: number };
  onPress?: any;
  onLongPress?: any;
  textStyle?: any;
  buttonStyle?: any;
  overlayStyle?: any;
}

const AppButton = ({
  text,
  iconLeft,
  iconRight,
  buttonType = 'contained', // todo: rename to variant
  buttonShapeType = 'rounded', // todo: rename to shape
  buttonSizeType = 'medium', // todo: rename to size
  theme = buttonType === 'contained' ? 'primary' : buttonType === 'outlined' ? 'secondary' : 'dark_gray',
  showDefaultIconColor = false,
  hideColorChange = false,
  isFloating = false,
  isDisabled = false,
  numberOfLines = 1,
  showErrorMessageOnPress = false, // ! naming
  hitSlop = { top: 0, right: 0, bottom: 0, left: 0 },
  onPress,
  onLongPress,
  textStyle,
  buttonStyle,
  overlayStyle,
}: ButtonProps) => {
  // console.log('⭐️ Button:', `${theme}_${buttonType}`, '|', text);

  return (
    <Pressable
      hitSlop={hitSlop}
      disabled={isDisabled && !showErrorMessageOnPress} // ! commented out
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => {
        const showOpacityChange = buttonType === 'text' && !hideColorChange && !isDisabled && pressed;
        return [
          styles.default_button,
          styles[buttonShapeType],
          styles[buttonSizeType], // // (no longer applicable) buttonSizeType needs to be before buttonShapeType because of 'rectangle' -> refactor code to prevent this (get rid of 'paddingVertical: 16' prop in rectangle)
          styles[`${buttonType}_button_${theme}`],
          isFloating && styles.floating,
          isDisabled && styles.disabled_contained_button, // todo: need more code for various types of buttons
          showOpacityChange && styles.pressed_button_opacity,
          buttonStyle,
        ];
      }}
    >
      {({ pressed }) => {
        const showColorChange = buttonType !== 'text' && !hideColorChange && !isDisabled && pressed;
        return (
          <>
            <View
              style={[
                styles.default_button_overlay,
                styles[buttonSizeType],
                styles[buttonShapeType],
                showColorChange && styles.pressed_button_overlay,
                overlayStyle,
              ]}
            />
            {iconLeft && (
              <Icon
                icon={iconLeft}
                iconSize={buttonSizeType === 'small' ? 20 : 24} // todo: refactor
                iconStyle={[
                  styles.default_icon_left,
                  !showDefaultIconColor && styles[`${buttonType}_button_icon_${theme}`],
                  isDisabled && styles.disabled_icon,
                ]}
              />
            )}
            <Text
              type={buttonShapeType === 'rounded' || buttonSizeType === 'small' ? 'button' : 'button_large'} // todo: refactor
              numberOfLines={numberOfLines}
              excludeFontPadding // for some reason this solves the problem of android text being below center
              style={[
                styles.default_text,
                styles[`${buttonType}_button_text_${theme}`],
                isDisabled && styles.disabled_text,
                textStyle,
              ]}
            >
              {text}
            </Text>
            {iconRight && (
              <Icon
                icon={iconRight}
                iconStyle={[
                  styles.default_icon_right,
                  !showDefaultIconColor && styles[`${buttonType}_button_icon_${theme}`],
                  isDisabled && styles.disabled_icon,
                ]}
              />
            )}
          </>
        );
      }}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  // * default
  default_button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // borderColor: 'transparent', // ! bad code * need this to make height the same for all button types
    // borderWidth: 1,
    overflow: isAndroid ? 'hidden' : 'visible', // * needed for android (overlay is rectangle/sticking out without it)
  },
  pressed_button_opacity: {
    opacity: 0.4,
  },

  // * button sizes
  small: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  medium: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },

  // * button shapes
  rounded: {
    borderRadius: 30, // button height is 38 so 19 is enough but wrote 30 just in case
  },
  rounded_corners: {
    borderRadius: 8,
  },
  rectangle: {
    // paddingVertical: 16, // ! bad code
  },

  // * contained button colors/themes
  contained_button_primary: { backgroundColor: colors.PRIMARY }, // ✅
  contained_button_secondary: { backgroundColor: colors.SECONDARY }, // ✅
  contained_button_light_yellow: { backgroundColor: colors.LIGHT_YELLOW }, // ✅
  contained_button_light_gray: { backgroundColor: colors.LIGHTEST_GRAY }, // ✅
  contained_button_dark_gray: { backgroundColor: colors.DARK_GRAY }, // ✅ // ! not being used atm
  contained_button_white: { backgroundColor: colors.WHITE }, // ✅
  contained_button_danger: { backgroundColor: colors.DANGER }, // ✅

  contained_button_text_primary: { color: fontColors.SECONDARY }, // ✅
  contained_button_text_secondary: { color: fontColors.PRIMARY }, // ✅
  contained_button_text_light_yellow: { color: fontColors.SECONDARY }, // ✅
  contained_button_text_light_gray: { color: fontColors.DARK_GRAY }, // ✅ // ! unnecessary
  contained_button_text_dark_gray: { color: fontColors.WHITE }, // ✅
  contained_button_text_white: { color: fontColors.DARK_GRAY }, // ✅
  contained_button_text_danger: { color: fontColors.WHITE }, // ✅

  contained_button_icon_primary: { tintColor: colors.SECONDARY }, // ✅
  contained_button_icon_secondary: { tintColor: colors.PRIMARY }, // ✅
  contained_button_icon_light_yellow: { tintColor: colors.SECONDARY }, // ✅
  contained_button_icon_light_gray: { tintColor: colors.DARK_GRAY }, // ✅
  contained_button_icon_dark_gray: { tintColor: colors.WHITE }, // ✅
  contained_button_icon_white: { tintColor: colors.DARK_GRAY }, // ✅

  // * outlined button colors/themes
  outlined_button_primary: { borderColor: colors.PRIMARY, borderWidth: 1 }, // ✅ // ! not being used atm
  outlined_button_secondary: { borderColor: colors.SECONDARY, borderWidth: 1 }, // ✅
  outlined_button_light_yellow: { borderColor: colors.LIGHT_YELLOW, borderWidth: 1 }, // ✅ // ! not being used atm
  outlined_button_light_gray: { borderColor: colors.LIGHT_GRAY, borderWidth: 1 }, // ✅ // ! not being used atm
  outlined_button_dark_gray: { borderColor: colors.DARK_GRAY, borderWidth: 1 }, // ✅ // ! not being used atm
  outlined_button_white: { borderColor: colors.WHITE, borderWidth: 1 }, // ✅ // ! not being used atm

  outlined_button_text_primary: { color: fontColors.PRIMARY }, // ✅
  outlined_button_text_secondary: { color: fontColors.SECONDARY }, // ✅
  outlined_button_text_light_yellow: { color: fontColors.LIGHT_YELLOW }, // ✅
  outlined_button_text_light_gray: { color: fontColors.LIGHT_GRAY }, // ✅
  outlined_button_text_dark_gray: { color: fontColors.DARK_GRAY }, // ✅
  outlined_button_text_white: { color: fontColors.WHITE }, // ✅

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
  text_button_dark_gray: {}, // ✅ // ! not being used atm
  text_button_white: {}, // ✅ // ! not being used atm

  text_button_text_primary: { color: fontColors.PRIMARY }, // ✅
  text_button_text_secondary: { color: fontColors.SECONDARY }, // ✅
  text_button_text_light_yellow: { color: fontColors.LIGHT_YELLOW }, // ✅
  text_button_text_light_gray: { color: fontColors.LIGHT_GRAY }, // ✅
  text_button_text_dark_gray: { color: fontColors.DARK_GRAY }, // ✅
  text_button_text_white: { color: fontColors.WHITE }, // ✅

  text_button_icon_primary: { tintColor: colors.PRIMARY }, // ✅
  text_button_icon_secondary: { tintColor: colors.SECONDARY }, // ✅
  text_button_icon_light_yellow: { tintColor: colors.LIGHT_YELLOW }, // ✅
  text_button_icon_light_gray: { tintColor: colors.LIGHT_GRAY }, // ✅
  text_button_icon_dark_gray: { tintColor: colors.DARK_GRAY }, // ✅
  text_button_icon_white: { tintColor: colors.WHITE }, // ✅

  // * DISABLED
  disabled_contained_button: { backgroundColor: colors.LIGHTEST_GRAY }, // only for contained button
  disabled_text: { color: fontColors.LIGHT_GRAY },
  disabled_icon: { tintColor: colors.LIGHT_GRAY },

  // *** button overlay
  default_button_overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    // backgroundColor: 'blue',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  pressed_button_overlay: {
    backgroundColor: 'black',
    opacity: 0.04, // 0.05, 0.06, used to be 0.12
    // backgroundColor: 'green',
    // opacity: 0.3,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  // todo: delete 'text' style
  // * default text & icons
  default_text: {
    // includeFontPadding: false, // for some reason this solves the problem of android text being below center
    // borderColor: 'green', // ! delete
    // borderWidth: 1, // ! delete
    // backgroundColor: 'green',
    // color: 'red', // ! delete
  },
  default_icon_left: {
    marginRight: 8,
    // backgroundColor: colors.GRAY_LINE_1, // ! temp
    // borderColor: 'blue', // ! temp
    // borderWidth: 1, // ! temp
  },
  default_icon_right: {
    marginLeft: 8,
    // backgroundColor: colors.GRAY_LINE_1, // ! temp
    // borderColor: 'blue', // ! temp
    // borderWidth: 1, // ! temp
  },

  floating: isAndroid ? { ...defaultStyles.shadow_light } : { ...defaultStyles.shadow_dark },
});

// export default memo(AppButton);
export default AppButton;
