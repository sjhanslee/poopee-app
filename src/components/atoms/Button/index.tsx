import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Icon from '../Icon';
import Text from '../Text';
import { colors, defaultStyles } from '@constants';

// todo: find out why memo doesn't seem to work here (e.g. on MapContent -> when pressing 'Add a new place')
// todo: delete ButtonContent file if overkill just to prevent re-rendering (어차피 리렌더링 됨 ㅋ)

interface ButtonProps {
  text: string;
  iconLeft?: string;
  iconRight?: string;
  buttonType?: 'contained' | 'outlined' | 'text' | 'floating'; // ! delete floating?
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  buttonSizeType?: 'small' | 'medium';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
  isDisabled?: boolean;
  hideColorChange?: boolean;
  onPress?: any;
  onLongPress?: any;
  //
  theme?: 'primary' | 'secondary' | 'light_yellow' | 'white' | 'transparent';
  buttonStyle?: any;
  textStyle?: any;
}

const AppButton = ({
  text,
  iconLeft,
  iconRight,
  buttonType = 'contained', // todo: rename to variant
  buttonShapeType = 'rounded', // todo: rename to shape
  buttonSizeType = 'medium', // todo: rename to size
  isDisabled = false,
  hideColorChange = false,
  onPress,
  onLongPress,
  //
  theme = 'primary',
  buttonStyle,
  textStyle,
}: ButtonProps) => {
  console.log('⭐️ Button:', text);

  return (
    <Pressable
      // hitSlop={{ top: 0, right: 0, bottom: 0, left: 0 }}
      // disabled={isDisabled} // ! commented out
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => {
        return [
          styles.default_button,
          styles[buttonType],
          styles[buttonSizeType],
          styles[buttonShapeType],
          styles[`${theme}_button`],
          // isDisabled && { backgroundColor: colors.GRAY_LINE_1 }, // todo: need more code for various types of buttons
          buttonStyle,
        ];
      }}
    >
      {({ pressed }) => {
        const showColorChange = !hideColorChange && !isDisabled && pressed;
        return (
          <>
            <View
              style={[
                styles.button_overlay_wrapper,
                styles[buttonSizeType],
                styles[buttonShapeType],
                showColorChange && styles.button_overlay,
                isDisabled && { backgroundColor: colors.GRAY_LINE_1 }, // todo: need more code for various types of buttons
              ]}
            />
            {iconLeft && <Icon icon={iconLeft} iconStyle={[styles.icon_left, styles[`${theme}_icon`]]} />}
            <Text
              type={buttonShapeType === 'rounded' ? 'button' : 'button_large'}
              numberOfLines={1}
              excludeFontPadding // for some reason this solves the problem of android text being below center
              style={[
                styles.default_text,
                //
                styles[`${theme}_text`],
                textStyle,
              ]}
            >
              {text}
            </Text>
            {iconRight && <Icon icon={iconRight} iconStyle={[styles.icon_right, styles[`${theme}_icon`]]} />}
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
    borderColor: 'transparent', // ! bad code * need this to make height the same for all button types
    borderWidth: 1,
  },

  // * button types // ! rename to button variants?
  contained: {
    backgroundColor: colors.PRIMARY,
  },
  outlined: {
    borderColor: colors.SECONDARY,
    borderWidth: 1,
  },
  text: {
    //
  },

  // * button colors/themes
  primary_button: {
    backgroundColor: colors.PRIMARY,
  },
  secondary_button: {
    backgroundColor: colors.SECONDARY,
  },
  light_yellow_button: {
    backgroundColor: colors.LIGHT_YELLOW,
  },
  white_button: {
    backgroundColor: colors.WHITE,
  },
  transparent_button: {
    backgroundColor: 'transparent',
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

  // * button shapes
  rounded: {
    borderRadius: 30, // button height is 38 so 19 is enough but wrote 30 just in case
  },
  rounded_corners: {
    borderRadius: 8,
  },
  rectangle: {
    paddingVertical: 16, // ! bad code
  },

  // ! delete floating button type (just add shadow stuff to buttonStyle when using in MapContent)
  floating: {
    ...defaultStyles.shadow_light,
  },

  // *** button overlay
  button_overlay_wrapper: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    // backgroundColor: 'blue',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  button_overlay: {
    backgroundColor: 'black',
    opacity: 0.12,
    // backgroundColor: 'green',
    // opacity: 0.3,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  // todo: delete 'text' style
  // * default text & icons
  default_text: {
    // includeFontPadding: false, // for some reason this solves the problem of android text being below center
    borderColor: 'green', // ! delete
    borderWidth: 1, // ! delete
    // color: 'red', // ! delete
  },
  icon_left: {
    marginRight: 8,
    backgroundColor: colors.GRAY_LINE_1, // ! temp
  },
  icon_right: {
    marginLeft: 8,
    backgroundColor: colors.GRAY_LINE_1, // ! temp
  },

  // * text colors/themes
  primary_text: {
    color: colors.SECONDARY,
  },
  secondary_text: {
    color: colors.PRIMARY,
  },
  light_yellow_text: {
    color: colors.SECONDARY,
  },
  white_text: {
    color: colors.SECONDARY,
  },
  transparent_text: {
    color: colors.SECONDARY,
  },

  // * icon colors/themes
  primary_icon: {
    tintColor: colors.SECONDARY,
  },
  secondary_icon: {
    tintColor: colors.PRIMARY,
  },
  light_yellow_icon: {
    tintColor: colors.RED, // ! temp
  },
  white_icon: {
    tintColor: colors.RED, // ! temp
  },
  transparent_icon: {
    tintColor: colors.RED, // ! temp
  },
});

// export default memo(AppButton);
export default AppButton;
