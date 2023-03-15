import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@atoms';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

interface BottomButtonProps {
  text: string;
  isDisabled?: boolean;
  showErrorMessageOnPress?: boolean;
  onPress: () => void;
  textStyle?: any;
  buttonStyle?: any;
}

const BottomButton = ({
  text,
  isDisabled = false,
  showErrorMessageOnPress = false,
  onPress,
  textStyle,
  buttonStyle,
}: BottomButtonProps) => {
  return (
    <View style={styles.button_wrapper}>
      <Button
        text={text}
        buttonShapeType={'rounded_corners'}
        isFloating={!isDisabled}
        isDisabled={isDisabled}
        showErrorMessageOnPress={showErrorMessageOnPress}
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
  },
});

export default BottomButton;
