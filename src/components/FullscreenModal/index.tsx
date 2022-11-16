import React, { memo } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import Header from './Header';
import { colors, STATUS_BAR_HEIGHT } from '@constants';

// todo: find out if memo works here
interface FullscreenModalProps {
  headerTitleText: string;
  headerLeftButtonText?: string;
  headerLeftButtonIcon?: string;
  headerLeftText?: string;
  headerRightButtonText?: string;
  headerRightButtonIcon?: string;
  headerRightText?: string;
  isVisible: boolean;
  children: JSX.Element | JSX.Element[];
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
  isVisible,
  hasMarginTop = false,
  children,
  onPressLeftHeaderButton,
  onPressRightHeaderButton,
}: FullscreenModalProps) => {
  // console.log('⭐️ FullscreenModal:', headerTitleText, STATUS_BAR_HEIGHT);

  return (
    <Modal
      animationType={'slide'}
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
