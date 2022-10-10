import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles, icons } from '@constants';
interface ButtonProps {
  title: string;
  iconLeft?: string;
  iconRight?: string;
  buttonType?: 'contained' | 'outlined' | 'text' | 'floating'; // ! delete floating?
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
  isDisabled?: boolean;
  onPressIn?: any;
  onPressOut?: any;
  onPress?: any;
  onLongPress?: any;
  buttonStyle?: any;
  textStyle?: any;
}

const AppButton = ({
  title,
  iconLeft,
  iconRight,
  buttonType = 'contained',
  buttonShapeType = 'rounded',
  isDisabled = false,
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  buttonStyle,
  textStyle,
}: ButtonProps) => {
  return (
    <Pressable
      disabled={isDisabled}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.default_button, styles[`button_${buttonShapeType}`], styles[buttonType], buttonStyle]}
    >
      {iconLeft && <Image source={icons[iconLeft]} style={styles.icon_left} />}
      {/* {iconLeft && <View style={styles.icon_left} />} */}
      <Text
        type={buttonShapeType === 'rounded' ? 'button' : 'button_large'}
        numberOfLines={1}
        excludeFontPadding // for some reason this solves the problem of android text being below center
        style={[styles.title, textStyle]}
      >
        {title}
      </Text>
      {iconRight && <Image source={icons[iconRight]} style={styles.icon_right} />}
      {/* {iconRight && <View style={styles.icon_right} />} */}
    </Pressable>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  default_button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    // paddingVertical: 6,
    // paddingHorizontal: 12,
    borderColor: 'transparent', // * need this to make height the same for all button types
    borderWidth: 1,
  },

  // * button shape types
  button_rounded: {
    borderRadius: 30, // button height is 38 so 19 is enough but wrote 30 just in case
  },
  button_rounded_corners: {
    borderRadius: 8,
  },
  button_rectangle: {
    paddingVertical: 16,
  },

  // * button types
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

  // ! delete floating button type (just add shadow stuff to buttonStyle when using in MapScreen)
  floating: {
    ...defaultStyles.shadow_light,
  },

  // todo: delete 'title' style
  title: {
    // includeFontPadding: false, // for some reason this solves the problem of android text being below center
    // borderColor: 'green',
    // borderWidth: 1,
  },
  icon_left: {
    height: 24,
    width: 24,
    marginRight: 8,
    backgroundColor: colors.GRAY_LINE_1,
  },
  icon_right: {
    height: 24,
    width: 24,
    marginLeft: 8,
    backgroundColor: colors.GRAY_LINE_1,
  },
});
