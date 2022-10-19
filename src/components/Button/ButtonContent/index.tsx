import React, { memo } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Text from '../../Text';
import { colors, defaultStyles, icons } from '@constants';

interface ButtonContentProps {
  title: string;
  iconLeft?: string;
  iconRight?: string;
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
  textStyle?: any;
}

const ButtonContent = ({ title, iconLeft, iconRight, buttonShapeType = 'rounded', textStyle }: ButtonContentProps) => {
  // console.log('⭐️ ButtonContent:', title);

  return (
    <>
      {iconLeft && <Image source={icons[iconLeft]} style={styles.icon_left} />}
      <Text
        type={buttonShapeType === 'rounded' ? 'button' : 'button_large'}
        numberOfLines={1}
        excludeFontPadding // for some reason this solves the problem of android text being below center
        style={[styles.title, textStyle]}
      >
        {title}
      </Text>
      {iconRight && <Image source={icons[iconRight]} style={styles.icon_right} />}
    </>
  );
};

const styles = StyleSheet.create({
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
    // backgroundColor: colors.GRAY_LINE_1,
  },
  icon_right: {
    height: 24,
    width: 24,
    marginLeft: 8,
    // backgroundColor: colors.GRAY_LINE_1,
  },
});

// export default memo(ButtonContent); // works but commenting out
export default ButtonContent;
