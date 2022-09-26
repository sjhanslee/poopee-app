import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { colors, STATUS_BAR_HEIGHT } from '@constants';

interface FullscreenModalProps {
  topBarTitle?: string;
  isVisible: boolean;
  children: JSX.Element | JSX.Element[];
  hideModal: any;
}

const FullscreenModal = ({ topBarTitle, isVisible, children, hideModal }: FullscreenModalProps) => {
  return (
    <Modal
      animationType={'slide'}
      // statusBarTranslucent // android only
      transparent={true}
      visible={isVisible}
      // onRequestClose={() => {
      //   Alert.alert('Modal has been closed.');
      //   setModalVisible(!modalVisible);
      // }}
    >
      <View style={styles.top_bar_wrapper}>
        <Text>backfnksdfdsnfk</Text>
        <Text>{topBarTitle}</Text>
        <Pressable onPress={hideModal}>
          <Text>Done</Text>
        </Pressable>
      </View>
      <View style={styles.children_wrapper}>{children}</View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  top_bar_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: STATUS_BAR_HEIGHT,
    paddingVertical: 16,
    backgroundColor: colors.PRIMARY,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderColor: 'blue',
    borderWidth: 1,
  },
  children_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },
});

export default FullscreenModal;
