import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Text from '../Text';
import { colors, defaultStyles, isIos, STATUS_BAR_HEIGHT } from '@constants';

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
        <Pressable style={styles.cancel_button} onPress={hideModal}>
          <Text>Cancel</Text>
        </Pressable>
        <Text numberOfLines={1} style={styles.top_bar_title}>
          {topBarTitle}
        </Text>
        <Pressable style={styles.done_button} onPress={hideModal}>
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
    alignItems: 'center',
    marginTop: isIos ? STATUS_BAR_HEIGHT : 0,
    padding: 16,
    backgroundColor: colors.PRIMARY,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    ...defaultStyles.shadow_dark,
  },
  cancel_button: {
    alignItems: 'flex-start',
    width: 64, // ! temp solution
    // borderColor: 'red',
    // borderWidth: 1,
  },
  top_bar_title: {
    flex: 1,
    marginHorizontal: 16,
    textAlign: 'center',
    fontWeight: '800',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  done_button: {
    alignItems: 'flex-end',
    width: 64, // ! temp solution
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  children_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },
});

export default FullscreenModal;
