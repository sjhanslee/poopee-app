import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import Header from './Header';
import { colors, STATUS_BAR_HEIGHT } from '@constants';

// todo: find out if memo works here
// todo: move Header content here and delete Header?

interface FullscreenModalProps {
  headerTitleText: string;
  headerLeftButtonText?: string;
  headerLeftButtonIcon?: string;
  headerLeftText?: string;
  headerRightButtonText?: string;
  headerRightButtonIcon?: string;
  headerRightText?: string;
  children: JSX.Element | JSX.Element[];
  isVisible: boolean;
  animationType?: 'slide' | 'none' | 'fade';
  hasMarginTop?: boolean;
  onPressLeftHeaderButton?: any;
  onPressRightHeaderButton: any;
}

const FullscreenModal = ({
  headerTitleText,
  headerLeftButtonText,
  headerLeftButtonIcon,
  headerLeftText,
  headerRightButtonText,
  headerRightButtonIcon,
  headerRightText,
  children,
  isVisible,
  animationType = 'slide',
  hasMarginTop = false,
  onPressLeftHeaderButton,
  onPressRightHeaderButton,
}: FullscreenModalProps) => {
  // console.log('⭐️ FullscreenModal:', headerTitleText, STATUS_BAR_HEIGHT);

  return (
    <Modal
      animationType={animationType}
      statusBarTranslucent // android only
      transparent={true}
      visible={isVisible}
      // onRequestClose={() => {
      //   Alert.alert('Modal has been closed.');
      //   setModalVisible(!modalVisible);
      // }}
    >
      <Header
        titleText={headerTitleText}
        leftButtonText={headerLeftButtonText}
        leftButtonIcon={headerLeftButtonIcon}
        leftText={headerLeftText}
        rightButtonText={headerRightButtonText}
        rightButtonIcon={headerRightButtonIcon}
        rightText={headerRightText}
        hasMarginTop={hasMarginTop}
        onPressLeftButton={onPressLeftHeaderButton}
        onPressRightButton={onPressRightHeaderButton}
      />
      <View style={styles.children_wrapper}>{children}</View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  children_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
    // backgroundColor: colors.WHITE,
  },
});

// export default memo(FullscreenModal); // works but commenting out
export default FullscreenModal;
