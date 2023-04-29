import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { colors, icons } from '@constants';

// ! delete component if unneccesary

interface IconProps {
  icon: string;
  iconSize?: number;
  isSquare?: boolean;
  color?: string;
  iconStyle?: any;
}

const Icon = ({ icon, iconSize = 24, isSquare = true, color, iconStyle }: IconProps) => {
  return (
    <Image
      source={icons[icon]}
      style={[
        styles.icon,
        { height: iconSize },
        isSquare && { width: iconSize },
        color && { tintColor: color },
        iconStyle,
      ]}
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
