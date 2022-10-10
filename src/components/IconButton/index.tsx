import React from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';
import { colors, icons } from '@constants';

interface IconButtonProps {
  icon: string;
  buttonType?: 'contained' | 'outlined' | 'text' | 'floating'; // ! delete floating?
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  isDisabled?: boolean;
  onPressIn?: any;
  onPressOut?: any;
  onPress?: any;
  onLongPress?: any;
  buttonStyle?: any;
}

const IconButton = ({
  icon,
  buttonType = 'contained',
  buttonShapeType = 'rounded',
  isDisabled = false,
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  buttonStyle,
}: IconButtonProps) => {
  return (
    <Pressable
      disabled={isDisabled}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.default_button, styles[`button_${buttonShapeType}`], styles[buttonType], buttonStyle]}
    >
      <Image source={icons[icon]} style={styles.icon} />
      {/* <View style={styles.icon} /> */}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  default_button: {
    padding: 12,
    borderColor: 'transparent', // not sure if needed here
    borderWidth: 1,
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
  outlined: {
    borderColor: colors.SECONDARY,
    borderWidth: 1,
  },
  text: {
    //
  },

  icon: {
    height: 24,
    width: 24,
    borderColor: 'red',
    borderWidth: 1,
  },
});

export default IconButton;
