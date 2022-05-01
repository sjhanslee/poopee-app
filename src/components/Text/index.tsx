import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { fontColors, fontSizes, fontTypes } from '@constants';

interface TextProps {
  type?: string;
  children: any;
  numberOfLines?: number;
  excludeFontPadding?: boolean;
  style?: any;
}

const AppText = ({ type = 'b1', children, numberOfLines, excludeFontPadding, style, ...props }: TextProps) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[styles.default_text, styles[type], { includeFontPadding: !excludeFontPadding }, style]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  default_text: {
    color: fontColors.DARK_GRAY,
    fontFamily: fontTypes.default_font,
    fontWeight: 'normal',
    textTransform: 'none',
  },
  h1: {
    fontSize: fontSizes.heading_1,
  },
  h2: {
    fontSize: fontSizes.heading_2,
    fontWeight: '800',
  },
  sh1: {
    fontSize: fontSizes.subheading_1,
  },
  sh2: {
    fontSize: fontSizes.subheading_2,
    color: fontColors.MEDIUM_GRAY,
  },
  b1: {
    fontSize: fontSizes.body_1,
  },
  b2: {
    fontSize: fontSizes.body_2,
  },
  button: {
    fontSize: fontSizes.button,
  },
});

export default AppText;
