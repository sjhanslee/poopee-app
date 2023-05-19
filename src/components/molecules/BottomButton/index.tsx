import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@atoms';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

interface BottomButtonProps {
  text: string;
  isDisabled?: boolean;
  showErrorMessageOnPress?: boolean;
  hideMarginBottom?: boolean;
  onPress: () => void;
  textStyle?: any;
  buttonStyle?: any;
}

const BottomButton = ({
  text,
  isDisabled = false,
  showErrorMessageOnPress = false,
  hideMarginBottom = false,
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
        buttonStyle={[
          styles.button,
          {
            marginBottom: hideMarginBottom
              ? 12 // matching with marginTop: 12
              : BOTTOM_INSET,
          },
          buttonStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  button_wrapper: {
    backgroundColor: colors.BACKGROUND,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  button: {
    marginTop: 12,
    marginHorizontal: 16,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default BottomButton;
