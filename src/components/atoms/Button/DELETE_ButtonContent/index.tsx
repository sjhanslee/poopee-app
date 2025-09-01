import React from 'react';
import { Image, StyleSheet } from 'react-native';
import Text from '../../Text';
import { icons } from '@constants';

interface ButtonContentProps {
  text: string;
  iconLeft?: string;
  iconRight?: string;
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
  textStyle?: any;
}

const ButtonContent = ({ text, iconLeft, iconRight, buttonShapeType = 'rounded', textStyle }: ButtonContentProps) => {
  return (
    <>
      {iconLeft && <Image source={icons[iconLeft]} style={styles.icon_left} />}
      <Text
        type={buttonShapeType === 'rounded' ? 'button' : 'button_large'}
        numberOfLines={1}
        excludeFontPadding // for some reason this solves the problem of android text being below center
        style={[styles.text, textStyle]}
      >
        {text}
      </Text>
      {iconRight && <Image source={icons[iconRight]} style={styles.icon_right} />}
    </>
  );
};

const styles = StyleSheet.create({
  // todo: delete 'text' style
  text: {
  },
  icon_left: {
    height: 24,
    width: 24,
    marginRight: 8,
  },
  icon_right: {
    height: 24,
    width: 24,
    marginLeft: 8,
  },
});

export default ButtonContent;
