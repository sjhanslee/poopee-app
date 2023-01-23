import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';
import { colors, defaultStyles } from '@constants';

// todo: add icon-related code if necessary

interface BadgeProps {
  text?: string;
  icon?: string;
  isBoldText?: boolean;
  isFloating?: boolean;
  textStyle?: any;
  wrapperStyle?: any;
}

const Badge = ({ text, icon, isBoldText = false, isFloating = false, textStyle, wrapperStyle }: BadgeProps) => {
  return (
    <View style={[styles.badge_wrapper, isFloating && defaultStyles.shadow_dark, wrapperStyle]}>
      <Text numberOfLines={1} excludeFontPadding style={[isBoldText && styles.bold_text, textStyle]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge_wrapper: {
    // paddingVertical: 2,
    paddingHorizontal: 6,
    backgroundColor: colors.WHITE, // #F6F3F2 , #EAEAEA
    // backgroundColor: '#EAEAEA', // #F6F3F2 , #EAEAEA
    // backgroundColor: colors.GRAY_LINE_1,
    borderRadius: 100, //! should I find actually 1/2 value of width or height?
  },
  bold_text: {
    fontWeight: 'bold',
  },
});

export default Badge;
