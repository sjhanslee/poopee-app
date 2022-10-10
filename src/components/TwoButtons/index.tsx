import React from 'react';
import { StyleSheet, View } from 'react-native';
import Button from '../Button';
import { colors } from '@constants';

interface TwoButtonsProps {
  titleLeftButton: string;
  titleRightButton: string;
  onPressLeftButton?: any;
  onPressRightButton?: any;
}

const TwoButtons = ({ titleLeftButton, titleRightButton, onPressLeftButton, onPressRightButton }: TwoButtonsProps) => {
  return (
    <View style={styles.buttons_wrapper}>
      <Button
        title={titleLeftButton}
        buttonType={'text'}
        buttonShapeType={'rounded_corners'}
        onPress={onPressLeftButton}
        buttonStyle={styles.button_left}
      />
      <Button
        title={titleRightButton}
        buttonShapeType={'rounded_corners'}
        onPress={onPressRightButton}
        buttonStyle={styles.button_right}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  buttons_wrapper: {
    // position: 'absolute',
    // marginBottom: BOTTOM_INSET,
    flexDirection: 'row',
    paddingTop: 16, // ! 8?
    paddingHorizontal: 16,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderColor: 'orange',
    borderWidth: 1,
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
