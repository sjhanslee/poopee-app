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

const Icon = ({
  icon,
  iconSize = 24,
  isSquare = true,
  color,
  // color = 'orange',
  iconStyle,
}: IconProps) => {
  // const isMaleIcon: boolean =
  //   icon === 'gender_male' ||
  //   icon === 'gender_male_accessible' ||
  //   icon === 'gender_male_min_width' ||
  //   icon === 'gender_male_accessible_min_width';
  // const isFemaleIcon: boolean =
  //   icon === 'gender_female' ||
  //   icon === 'gender_female_accessible' ||
  //   icon === 'gender_female_min_width' ||
  //   icon === 'gender_female_accessible_min_width';
  // const isUnisexIcon: boolean =
  //   icon === 'gender_unisex' || icon === 'gender_unisex_min_width' || icon === 'gender_unisex_accessible_min_width';

  return (
    <Image
      source={icons[icon]}
      style={[
        styles.icon,
        { height: iconSize },
        isSquare && { width: iconSize },
        // { tintColor: isMaleIcon ? colors.BLUE : isFemaleIcon ? colors.DANGER : isUnisexIcon ? colors.PURPLE : color },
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
