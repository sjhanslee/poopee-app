import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@atoms';
import { colors } from '@constants';

interface IconTextProps {
  icon: string;
  text: string;
  isVisible: boolean;
  isSmallIcon?: boolean;
  isTextOnRight?: boolean;
  color?: string;
  wrapperStyle?: any;
}

const IconText: React.FC<IconTextProps> = ({
  icon = 'temp_square',
  text = 'default_text',
  isVisible = false,
  isSmallIcon = false,
  isTextOnRight = false,
  color = colors.DARK_GRAY,
  wrapperStyle,
}) => {
  if (!isVisible) {
    return null;
  }
  return (
    <View
      style={[
        isTextOnRight ? styles.horizontal_icon_text_wrapper : styles.vertical_icon_text_wrapper,
        // { width: isSmallIcon ? 80 : 110 },
        wrapperStyle,
      ]}
    >
      <Icon
        icon={icon}
        iconSize={isSmallIcon ? 24 : 40}
        color={color}
        iconStyle={isTextOnRight ? styles.left_icon : styles.top_icon}
      />
      <Text
        numberOfLines={3}
        type={!isSmallIcon && isTextOnRight ? 'label_medium' : 'body'}
        style={[isTextOnRight ? styles.right_text : styles.bottom_text, color && { color }]}
      >
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  // * ICON TEXT WRAPPER
  vertical_icon_text_wrapper: {
    alignItems: 'center',
    width: 110,
    paddingVertical: 12,
    paddingHorizontal: 6,
    // borderColor: colors.BLACK, // ! temp
    // borderColor: colors.GRAY_LINE_1, // ! temp
    // borderWidth: 1, // ! temp
  },
  horizontal_icon_text_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: colors.BLACK, // ! temp
    // borderWidth: 1, // ! temp
  },

  // * ICON
  top_icon: {
    marginBottom: 8,
  },
  left_icon: {},

  // * TEXT
  bottom_text: {
    textAlign: 'center',
  },
  right_text: {
    marginLeft: 2,
  },
});

export default IconText;
