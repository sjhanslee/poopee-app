import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles } from '@constants';
import TempImage from '@images/poopee_button.png';

const iconStuff = {
  add: TempImage,
  chevron_down: TempImage,
};

interface ButtonProps {
  title: string;
  iconLeft?: string;
  iconRight?: string;
  buttonType?: 'contained' | 'outlined' | 'text' | 'floating'; // ! delete floating?
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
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
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  buttonStyle,
  textStyle,
}: ButtonProps) => {
  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles[`button_${buttonShapeType}`], styles[buttonType], buttonStyle]}
    >
      {/* {iconLeft && <Image source={iconStuff[iconLeft]} style={styles.icon_left} />} */}
      {iconLeft && <View style={styles.icon_left} />}
      <Text
        type={buttonShapeType === 'rounded' ? 'button' : 'button_large'}
        numberOfLines={1}
        excludeFontPadding // for some reason this solves the problem of android text being below center
        style={[styles.title, textStyle]}
      >
        {title}
      </Text>
      {/* {iconRight && <Image source={iconStuff[iconRight]} style={styles.icon_right} />} */}
      {iconRight && <View style={styles.icon_right} />}
    </Pressable>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  // ! name was default_button
  button_rounded: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // paddingVertical: 6,
    // paddingHorizontal: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 30, // button height is 38 so 19 is enough but wrote 30 just in case
    borderColor: 'transparent', // * need this to make height the same for all button types
    borderWidth: 1,
  },
  button_rounded_corners: {
    paddingVertical: 8,
    borderRadius: 8,
    borderColor: 'transparent', // not sure if needed here
    borderWidth: 1,
  },
  button_rectangle: {
    padding: 16,
    borderColor: 'transparent', // not sure if needed here
    borderWidth: 1,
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
});
