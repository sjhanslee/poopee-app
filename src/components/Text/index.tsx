import React, { memo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { fontColors, fontSizes, fontTypes } from '@constants';

interface TextProps {
  type?:
    | 'heading_small'
    | 'heading'
    | 'label'
    | 'label_red'
    | 'label_large'
    | 'label_large_red'
    | 'body'
    | 'button'
    | 'button_large';
  children: any;
  numberOfLines?: number;
  excludeFontPadding?: boolean;
  style?: any;
}

const AppText = ({ type = 'body', children, numberOfLines, excludeFontPadding, style, ...props }: TextProps) => {
  // console.log('⭐️ Text:', children);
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
  heading_small: {
    fontSize: fontSizes.heading_small,
  },
  heading: {
    color: fontColors.MEDIUM_GRAY,
    fontSize: fontSizes.heading,
    fontWeight: '800',
    // todo: add font weight
  },
  label: {
    // todo: add font color
    fontSize: fontSizes.label,
    fontWeight: '800',
  },
  label_red: {
    color: fontColors.RED,
    fontSize: fontSizes.label,
    fontWeight: '800',
  },
  label_large: {
    fontSize: fontSizes.label_large,
    fontWeight: '800',
  },
  label_large_red: {
    color: fontColors.RED,
    fontSize: fontSizes.label_large,
    fontWeight: '800',
  },
  body: {
    fontSize: fontSizes.body,
  },
  button: {
    // color: fontColors.RED, // ! delete or change to a different color
    fontSize: fontSizes.button,
    textAlign: 'center',
  },
  button_large: {
    fontSize: fontSizes.button_large,
    fontWeight: '800',
    textAlign: 'center',
  },
  // heading_large: {
  //   fontSize: fontSizes.heading_large,
  // },
  // body_large: {
  //   fontSize: fontSizes.body_large,
  // },
});

// export default memo(AppText); // works but commenting out
export default AppText;
