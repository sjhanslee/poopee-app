import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { colors, icons } from '@constants';

// ! delete component if unneccesary

interface IconProps {
  icon: string;
  iconSize?: number;
  isSquare?: boolean;
  iconStyle?: any;
}

const Icon = ({ icon, iconSize = 24, isSquare = true, iconStyle }: IconProps) => {
  return (
    <Image
      source={icons[icon]}
      style={[styles.icon, isSquare ? { height: iconSize, width: iconSize } : { height: iconSize }, iconStyle]}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    // tintColor: colors.SECONDARY,
    // backgroundColor: colors.GRAY_LINE_1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
});

export default Icon;
