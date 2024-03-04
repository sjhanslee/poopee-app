import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton, Text } from '@atoms';
import {
  colors,
  defaultStyles,
  fontColors,
  isIos,
  isStaging,
  //  STATUS_BAR_HEIGHT // ! delete
} from '@constants';

// todo (android): fix top bar wrapper paddingTop

interface HeaderProps {
  titleText: string;
  leftText?: string;
  leftButtonText?: string;
  leftButtonIcon?: string;
  rightText?: string;
  rightButtonText?: string;
  rightButtonIcon?: string;
  hasMarginTop?: boolean;
  onPressLeftButton?: any;
  onPressRightButton: any;
}

const Header = ({
  titleText,
  leftText,
  leftButtonText,
  leftButtonIcon,
  rightText,
  rightButtonText,
  rightButtonIcon,
  hasMarginTop = false,
  onPressLeftButton,
  onPressRightButton,
}: HeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.header_wrapper,
        isIos && hasMarginTop
          ? styles.header_ios_with_margin_top && { marginTop: insets.top }
          : hasMarginTop
          ? styles.header_android_with_margin_top && { marginTop: insets.top }
          : styles.header_without_margin_top && {
              paddingTop: insets.top + 8, // 8 is for paddingVertical of header_wrapper
            },
      ]}
    >
      {isStaging && !hasMarginTop && (
        <Text style={{ position: 'absolute', paddingLeft: 50, color: colors.RED }}>STG</Text>
      )}

      {leftButtonText && (
        <Button
          text={leftButtonText}
          buttonType={'text'}
          theme={'secondary'}
          onPress={onPressLeftButton}
          buttonStyle={styles.button_left}
        />
      )}
      {leftButtonIcon && (
        <IconButton
          icon={leftButtonIcon}
          buttonType={'text'}
          onPress={onPressLeftButton}
          buttonStyle={styles.icon_button_left}
          pressableStyle={styles.icon_button_left_pressable}
        />
      )}
      {leftText && <Text style={styles.side_text}>{leftText}</Text>}

      <Text
        type={'heading_small'}
        numberOfLines={1}
        style={[styles.title_text, !(leftButtonText || leftButtonIcon || leftText) && styles.text_with_left_margin]}
      >
        {titleText}
      </Text>

      {rightButtonText && (
        <Button
          text={rightButtonText}
          buttonType={'text'}
          theme={'secondary'}
          onPress={onPressRightButton}
          buttonStyle={styles.button_right}
        />
      )}
      {rightButtonIcon && (
        <IconButton
          icon={rightButtonIcon}
          buttonType={'text'}
          theme={'secondary'}
          onPress={onPressRightButton}
          buttonStyle={styles.icon_button_right}
          pressableStyle={styles.icon_button_right_presssable}
        />
      )}
      {rightText && <Text style={styles.side_text}>{rightText}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  header_wrapper: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: colors.PRIMARY,
    ...defaultStyles.shadow_dark,
    // borderColor: 'blue',
    // borderWidth: 1,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  header_ios_with_margin_top: {
    // marginTop: STATUS_BAR_HEIGHT, // ! delete
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  header_android_with_margin_top: {
    // marginTop: STATUS_BAR_HEIGHT, // ! delete
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderLeftWidth: 1,
    borderColor: colors.GRAY_LINE_1,
  },
  header_without_margin_top: {
    // paddingTop: STATUS_BAR_HEIGHT + 8, // ! delete
  },
  button_left: {
    maxWidth: 100,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  button_right: {
    maxWidth: 100,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  icon_button_left: {
    padding: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  icon_button_left_pressable: {
    marginHorizontal: 8,
  },
  icon_button_right: {
    padding: 8,
  },
  icon_button_right_presssable: {
    marginHorizontal: 8,
  },
  side_text: {
    marginHorizontal: 16,
    color: fontColors.SECONDARY,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  title_text: {
    flex: 1,
    fontWeight: '800',
    color: fontColors.SECONDARY,
    // textAlign: 'center',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  text_with_left_margin: {
    marginLeft: 16,
  },
});

// export default memo(Header); // works but commenting out
export default Header;
