import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { fontColors, fontSizes, fontTypes } from '@constants';
import { BodyType, HeadingType, LabelType } from '@types';

interface TextProps {
  type?: HeadingType | LabelType | BodyType | 'button' | 'button_large';
  children: any;
  numberOfLines?: number;
  excludeFontPadding?: boolean;
  style?: any;
}

const AppText = ({
  type = 'body',
  children,
  numberOfLines,
  excludeFontPadding,
  style,
  ...props
}: TextProps) => {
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

  // * Heading
  heading_small: {
    fontSize: fontSizes.heading_small,
  },
  heading: {
    color: fontColors.MEDIUM_GRAY,
    fontSize: fontSizes.heading,
    fontWeight: '800',
  },
  heading_medium: {
    color: fontColors.MEDIUM_GRAY,
    fontSize: fontSizes.heading_medium,
    fontWeight: '800',
  },
  heading_large: {
    color: fontColors.MEDIUM_GRAY,
    fontSize: fontSizes.heading_large,
    fontWeight: '800',
  },

  // * Label
  label: {
    fontSize: fontSizes.label,
    fontWeight: '800',
  },
  label_small: {
    fontSize: fontSizes.label_small,
    fontWeight: '800',
  },
  label_medium: {
    fontSize: fontSizes.label_medium,
    fontWeight: '800',
  },
  label_large: {
    fontSize: fontSizes.label_large,
    fontWeight: '800',
  },

  // * Body
  body_small: {
    fontSize: fontSizes.body_small,
  },
  body: {
    fontSize: fontSizes.body,
  },
  body_medium: {
    fontSize: fontSizes.body_medium,
  },
  body_large: {
    fontSize: fontSizes.body_large,
  },

  // * Button
  button: {
    fontSize: fontSizes.button,
    textAlign: 'center',
  },
  button_large: {
    fontSize: fontSizes.button_large,
    fontWeight: '800',
    textAlign: 'center',
  },
});

export default AppText;
