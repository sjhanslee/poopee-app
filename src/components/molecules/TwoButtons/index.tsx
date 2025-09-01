import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '@atoms';
import { BOTTOM_INSET, colors, defaultStyles, fontColors } from '@constants';
import { ButtonTheme, ButtonType } from '@types';

// todo: find out if memo works here

interface TwoButtonsProps {
  leftButtonText?: string;
  rightButtonText: string;
  leftButtonType?: ButtonType;
  leftButtonTheme?: ButtonTheme;
  isRightButtonDisabled?: boolean;
  onPressLeftButton?: any; // () => void;
  onPressRightButton?: any; // () => void;
}

const TwoButtons = ({
  leftButtonText = '',
  rightButtonText,
  leftButtonType = 'text',
  leftButtonTheme = 'dark_gray',
  isRightButtonDisabled = false,
  onPressLeftButton,
  onPressRightButton,
}: TwoButtonsProps) => {
  return (
    <View style={styles.buttons_wrapper}>
      {leftButtonText.length > 0 && (
        <Button
          text={leftButtonText}
          buttonType={leftButtonType}
          buttonShapeType={'rounded_corners'}
          theme={leftButtonTheme}
          onPress={onPressLeftButton}
          buttonStyle={styles.button_left}
        />
      )}
      <Button
        text={rightButtonText}
        buttonShapeType={'rounded_corners'}
        isDisabled={isRightButtonDisabled}
        showErrorMessageOnPress
        onPress={onPressRightButton}
        buttonStyle={styles.button_right}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  buttons_wrapper: {
    flexDirection: 'row',
    paddingTop: 12, // or 8, 16 (should be the same value as BottomButton marginTop)
    paddingHorizontal: 16,
    paddingBottom: BOTTOM_INSET, // or BOTTOM_INSET + 12
    backgroundColor: colors.BACKGROUND, // ! delete -> unnecessary
    ...defaultStyles.shadow_light,
  },
  button_left: {
    flex: 1,
    marginRight: 16,
  },
  button_right: {
    flex: 1,
  },
});

export default TwoButtons;
