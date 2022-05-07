import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles, fontColors } from '@constants';

interface Props {
  title: string;
  buttonType?: string;
  textType?: string;
  onPressIn?: any;
  onPressOut?: any;
  onPress?: any;
  onLongPress?: any;
  buttonStyle?: any;
  textStyle?: any;
}

const AppButton = ({
  title,
  buttonType,
  textType,
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  buttonStyle,
  textStyle,
}: Props) => {
  return (
    <Pressable
      style={[styles.default_button, styles[buttonType], buttonStyle]}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text type={textType} style={[styles.text, textStyle]}>
        {title}
      </Text>
    </Pressable>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  default_button: {
    justifyContent: 'center',
    marginRight: 5, //! might have to move this out later
    borderRadius: 30,
    paddingVertical: 7.5,
    paddingHorizontal: 10,
    backgroundColor: colors.WHITE,
  },
  text: {
    includeFontPadding: false, // for some reason this solves the problem of android text being below center
    textAlign: 'center',
    color: fontColors.SECONDARY,
  },

  // * button types
  floating: {
    ...defaultStyles.shadow_light,
  },
});
