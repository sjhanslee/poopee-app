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
  textType = 'button', // choice between 'button' and 'bottom_button'
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  buttonStyle,
  textStyle,
}: Props) => {
  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.default_button, styles[buttonType], buttonStyle]}
    >
      <Text
        type={textType}
        excludeFontPadding // for some reason this solves the problem of android text being below center
        style={[styles.text, textStyle]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  default_button: {
    justifyContent: 'center', // ! not sure if needed
    marginRight: 5, // ! might have to move this out later
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 30,
    backgroundColor: colors.WHITE,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  // todo: delete 'text' style
  text: {
    // includeFontPadding: false, // for some reason this solves the problem of android text being below center
  },

  // * button types
  floating: {
    ...defaultStyles.shadow_light,
  },
});
