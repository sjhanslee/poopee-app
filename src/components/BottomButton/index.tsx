import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@components';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

type BottomButtonProps = {
  text: string;
  isDisabled?: boolean;
  onPress: () => void;
  textStyle?: any;
  buttonStyle?: any;
};

const BottomButton = ({ text, isDisabled = false, onPress, textStyle, buttonStyle }: BottomButtonProps) => {
  return (
    <View style={styles.button_wrapper}>
      <Button
        text={text}
        buttonShapeType={'rounded_corners'}
        isDisabled={isDisabled}
        onPress={onPress}
        textStyle={textStyle}
        buttonStyle={[styles.button, buttonStyle]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  button_wrapper: {
    backgroundColor: colors.BACKGROUND,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
  },
  button: {
    marginTop: 12,
    marginBottom: BOTTOM_INSET,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
});

export default BottomButton;
