import React, { memo } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import Header from './Header';
import { colors, STATUS_BAR_HEIGHT } from '@constants';

// todo: find out if memo works here
interface FullscreenModalProps {
  topBarTitle: string;
  leftHeaderButtonText?: string;
  leftHeaderButtonIcon?: string;
  leftHeaderText?: string;
  rightHeaderButtonText?: string;
  rightHeaderButtonIcon?: string;
  rightHeaderText?: string;
  isVisible: boolean;
  children: JSX.Element | JSX.Element[];
  hasMarginTop?: boolean;
  onPressLeftHeaderButton?: any;
  onPressRightHeaderButton: any;
}

const FullscreenModal = ({
  topBarTitle,
  leftHeaderButtonText,
  leftHeaderButtonIcon,
  leftHeaderText,
  rightHeaderButtonText,
  rightHeaderButtonIcon,
  rightHeaderText,
  isVisible,
  hasMarginTop = false,
  children,
  onPressLeftHeaderButton,
  onPressRightHeaderButton,
}: FullscreenModalProps) => {
  // console.log('⭐️ FullscreenModal:', topBarTitle, STATUS_BAR_HEIGHT);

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
        title={topBarTitle}
        leftButtonText={leftHeaderButtonText}
        leftButtonIcon={leftHeaderButtonIcon}
        leftText={leftHeaderText}
        rightButtonText={rightHeaderButtonText}
        rightButtonIcon={rightHeaderButtonIcon}
        rightText={rightHeaderText}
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
  },
});

// export default memo(FullscreenModal); // works but commenting out
export default FullscreenModal;
