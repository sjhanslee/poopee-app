import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';
import { colors, icons } from '@constants';

interface IconButtonProps {
  icon: string;
  buttonType?: 'contained' | 'outlined' | 'text' | 'floating'; // ! delete floating?
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  isDisabled?: boolean;
  hideColorChange?: boolean;
  // onPressIn?: any; // ! delete
  // onPressOut?: any; // ! delete
  onPress?: any;
  onLongPress?: any;
  iconSize?: number;
  iconStyle?: any;
  buttonStyle?: any;
}

const IconButton = ({
  icon,
  buttonType = 'contained',
  buttonShapeType = 'rounded',
  isDisabled = false,
  hideColorChange = false,
  // onPressIn, // ! delete
  // onPressOut, // ! delete
  onPress,
  onLongPress,
  iconSize = 24, // ! delete iconSize if not needed
  iconStyle,
  buttonStyle,
}: IconButtonProps) => {
  // console.log('⭐️ IconButton:', icon);

  return (
    <Pressable
      disabled={isDisabled}
      // onPressIn={onPressIn} // ! delete
      // onPressOut={onPressOut} // ! delete
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => {
        console.log('IconButton pressed:', pressed);
        return [
          styles.default_button,
          styles[`button_${buttonShapeType}`],
          styles[buttonType],
          !hideColorChange && pressed && styles[`${buttonType}_pressed`],
          isDisabled && { opacity: 0.3 }, // todo: need more code for various types of buttons
          buttonStyle,
        ];
      }}
    >
      <Image source={icons[icon]} style={[styles.icon, { height: iconSize, width: iconSize }, iconStyle]} />
      {/* <View style={styles.icon} /> */}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  default_button: {
    padding: 12,
  },

  // * button shape types
  button_rounded: {
    borderRadius: 24,
  },
  button_rounded_corners: {
    borderRadius: 8,
  },
  button_rectangle: {
    //
  },

  // * button types
  contained: {
    backgroundColor: colors.PRIMARY,
  },
  contained_pressed: {
    backgroundColor: colors.LIGHT_GRAY, // ! temp color
  },
  outlined: {
    padding: 11, // * need this since "borderWidth: 1" takes up length as well
    borderColor: colors.SECONDARY,
    borderWidth: 1,
  },
  text: {
    //
  },

  icon: {
    // height: 24,
    // width: 24,
    tintColor: colors.SECONDARY,
    borderColor: 'red', // ! delete
    borderWidth: 1, // ! delete
    // backgroundColor: colors.GRAY_LINE_1,
  },
});

export default IconButton;
