import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles, fontColors, icons } from '@constants';
import ButtonContent from './ButtonContent';

// todo: find out why memo doesn't seem to work here (e.g. on MapContent -> when pressing 'Add a new place')
// todo: delete ButtonContent file if overkill just to prevent re-rendering (어차피 리렌더링 됨 ㅋ)

interface ButtonProps {
  title: string;
  iconLeft?: string;
  iconRight?: string;
  buttonType?: 'contained' | 'outlined' | 'text' | 'floating'; // ! delete floating?
  buttonShapeType?: 'rounded' | 'rounded_corners' | 'rectangle';
  buttonSizeType?: 'small' | 'medium';
  // need different levels of paddingVertical (6, 8, 16) and paddingHorizontal (12, 16)
  // backgroundColor (probs in buttonStyle)
  // text color (probs in textStyle)
  isDisabled?: boolean;
  onPressIn?: any;
  onPressOut?: any;
  onPress?: any;
  onLongPress?: any;
  buttonStyle?: any;
  textStyle?: any;
}

const AppButton = ({
  title,
  iconLeft,
  iconRight,
  buttonType = 'contained',
  buttonShapeType = 'rounded',
  buttonSizeType = 'medium',
  isDisabled = false,
  onPressIn,
  onPressOut,
  onPress,
  onLongPress,
  buttonStyle,
  textStyle,
}: ButtonProps) => {
  // console.log('⭐️ Button:', title);

  return (
    <Pressable
      disabled={isDisabled}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[
        styles.default_button,
        styles[`button_${buttonSizeType}`],
        styles[buttonType],
        styles[`button_${buttonShapeType}`],
        isDisabled && { backgroundColor: colors.GRAY_LINE_1 }, // todo: need more code for various types of buttons
        buttonStyle,
      ]}
    >
      <ButtonContent
        title={title}
        iconLeft={iconLeft}
        iconRight={iconRight}
        buttonShapeType={buttonShapeType}
        textStyle={[isDisabled && { color: fontColors.LIGHT_GRAY }, textStyle]}
      />
    </Pressable>
  );
  // return (
  //   <Pressable
  //     disabled={isDisabled}
  //     onPressIn={onPressIn}
  //     onPressOut={onPressOut}
  //     onPress={onPress}
  //     onLongPress={onLongPress}
  //     style={[styles.default_button, styles[`button_${buttonShapeType}`], styles[buttonType], buttonStyle]}
  //   >
  //     {iconLeft && <Image source={icons[iconLeft]} style={styles.icon_left} />}
  //     {/* {iconLeft && <View style={styles.icon_left} />} */}
  //     <Text
  //       type={buttonShapeType === 'rounded' ? 'button' : 'button_large'}
  //       numberOfLines={1}
  //       excludeFontPadding // for some reason this solves the problem of android text being below center
  //       style={[styles.title, textStyle]}
  //     >
  //       {title}
  //     </Text>
  //     {iconRight && <Image source={icons[iconRight]} style={styles.icon_right} />}
  //     {/* {iconRight && <View style={styles.icon_right} />} */}
  //   </Pressable>
  // );
};

const styles = StyleSheet.create({
  default_button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'transparent', // * need this to make height the same for all button types
    borderWidth: 1,
  },

  // * button types
  contained: {
    backgroundColor: colors.PRIMARY,
  },
  outlined: {
    borderColor: colors.SECONDARY,
    borderWidth: 1,
  },
  text: {
    //
  },

  // * button shape types
  button_rounded: {
    borderRadius: 30, // button height is 38 so 19 is enough but wrote 30 just in case
  },
  button_rounded_corners: {
    borderRadius: 8,
  },
  button_rectangle: {
    paddingVertical: 16,
  },

  // * button size types
  button_small: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  button_medium: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },

  // ! delete floating button type (just add shadow stuff to buttonStyle when using in MapContent)
  floating: {
    ...defaultStyles.shadow_light,
  },

  // // todo: delete 'title' style
  // title: {
  //   // includeFontPadding: false, // for some reason this solves the problem of android text being below center
  //   // borderColor: 'green',
  //   // borderWidth: 1,
  // },
  // icon_left: {
  //   height: 24,
  //   width: 24,
  //   marginRight: 8,
  //   backgroundColor: colors.GRAY_LINE_1,
  // },
  // icon_right: {
  //   height: 24,
  //   width: 24,
  //   marginLeft: 8,
  //   backgroundColor: colors.GRAY_LINE_1,
  // },
});

// export default memo(AppButton);
export default AppButton;
