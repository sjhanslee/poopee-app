import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Button from '../Button';
import { BOTTOM_INSET, colors, defaultStyles, fontColors } from '@constants';

// todo: find out if memo works here

interface TwoButtonsProps {
  titleLeftButton: string;
  titleRightButton: string;
  isLeftButtonHidden?: boolean;
  isRightButtonDisabled?: boolean;
  onPressLeftButton?: any;
  onPressRightButton?: any;
}

const TwoButtons = ({
  titleLeftButton,
  titleRightButton,
  isLeftButtonHidden = false,
  isRightButtonDisabled = false,
  onPressLeftButton,
  onPressRightButton,
}: TwoButtonsProps) => {
  // console.log('⭐️⭐️⭐️ TwoButtons', isRightButtonDisabled);
  return (
    <View style={styles.buttons_wrapper}>
      <Button
        title={titleLeftButton}
        buttonShapeType={'rounded_corners'}
        isDisabled={isLeftButtonHidden}
        onPress={onPressLeftButton}
        buttonStyle={[styles.button_left, isLeftButtonHidden && styles.disabled_button_left]}
        textStyle={isLeftButtonHidden && styles.disabled_button_text_left}
      />
      <Button
        title={titleRightButton}
        buttonShapeType={'rounded_corners'}
        // isDisabled={isRightButtonDisabled}
        onPress={onPressRightButton}
        buttonStyle={[styles.button_right, isRightButtonDisabled && styles.disabled_button_right]}
        textStyle={isRightButtonDisabled && styles.disabled_button_text_right}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  buttons_wrapper: {
    position: 'absolute',
    bottom: BOTTOM_INSET,
    flexDirection: 'row',
    paddingHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
  // buttons_wrapper: {
  //   // position: 'absolute',
  //   // bottom: 0,
  //   flexDirection: 'row',
  //   paddingTop: 16, // ! 8?
  //   paddingBottom: BOTTOM_INSET,
  //   paddingHorizontal: 16,
  //   // backgroundColor: colors.BACKGROUND,
  //   borderTopColor: colors.GRAY_LINE_1,
  //   borderTopWidth: 1,
  //   borderColor: 'orange',
  //   borderWidth: 1,
  //   // ...defaultStyles.shadow_light,
  // },
  button_left: {
    flex: 1,
    marginRight: 16,
    backgroundColor: colors.GRAY_LINE_1,
  },
  disabled_button_left: {
    backgroundColor: 'transparent',
  },
  disabled_button_text_left: {
    color: 'transparent',
  },
  button_right: {
    flex: 1,
  },
  disabled_button_right: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  disabled_button_text_right: {
    color: fontColors.LIGHT_GRAY,
  },
});

// export default memo(TwoButtons); // works but commenting out
export default TwoButtons;
