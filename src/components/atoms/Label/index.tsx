import React from 'react';
import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { defaultStyles, fontColors } from '@constants';
import { LabelType } from '@types';

// todo: find out if memo works here

interface LabelProps {
  text: string;
  textType?: LabelType; // ! not sure if good practice -> change to textSizeType
  isRequiredField?: boolean;
  isRedText?: boolean;
  hasShadow?: boolean;
  numberOfLines?: number;
  // textStyle?: any;
  color?: string;
  wrapperStyle?: any;
}

const Label = ({
  text,
  textType = 'label_medium', // 'label' (fontSize: 16) / 'label_large' (fontSize: 24)
  isRequiredField = false,
  isRedText = false,
  hasShadow = false,
  numberOfLines = 2,
  // textStyle,
  color = fontColors.DARK_GRAY,
  wrapperStyle,
}: LabelProps) => {
  return (
    <View style={[styles.label_wrapper, wrapperStyle]}>
      <Text
        type={textType}
        numberOfLines={numberOfLines}
        style={[
          styles.text,
          { color },
          // textStyle,
          isRedText && styles.text_red,
          hasShadow && styles.text_shadow,
        ]}
      >
        {text}
      </Text>
      {isRequiredField && (
        <Text type={textType} style={styles.asterisk}>
          *
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label_wrapper: {
    // flex: 1,
    flexDirection: 'row',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  text: {
    // borderColor: 'green',
    // borderWidth: 1,
  },
  text_red: {
    color: fontColors.RED,
  },
  text_shadow: {
    ...defaultStyles.shadow_darkest,
  },
  asterisk: {
    marginLeft: 4,
    color: fontColors.RED,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

// export default memo(Label); // works but commenting out
export default Label;
