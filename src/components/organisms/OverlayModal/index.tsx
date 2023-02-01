import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { Heading, IconButton } from '@atoms';
import { colors, defaultStyles } from '@constants';

// todo: work on component

type OverlayModalProps = {
  title?: string;
  isVisible: boolean;
  children: JSX.Element | JSX.Element[];
  onClose: () => void;
};

const OverlayModal = ({ title, isVisible, children, onClose }: OverlayModalProps) => {
  // console.log('OverlayModal title:', title);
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
      <View style={styles.overlay_modal_wrapper}>
        <View style={styles.modal_content_wrapper}>
          {title && (
            <View style={styles.header_wrapper}>
              <Heading text={title} textType={'heading_small'} style={styles.heading_text} />
              <IconButton icon={'clear'} buttonType={'text'} onPress={onClose} />
            </View>
          )}
          <View style={styles.children_wrapper}>{children}</View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay_modal_wrapper: {
    flex: 1,
    justifyContent: 'center',
    // borderColor: 'green',
    // borderWidth: 10,
  },
  modal_content_wrapper: {
    // maxHeight: 100,
    marginHorizontal: 16,
    // backgroundColor: 'dodgerblue',
    // backgroundColor: colors.BACKGROUND,
    backgroundColor: colors.WHITE,
    borderRadius: 15,
    ...defaultStyles.shadow_dark,
  },
  header_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginRight: 4,
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  heading_text: {
    marginLeft: 16,
    fontWeight: '800',
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  children_wrapper: {
    // borderColor: 'red',
    // borderWidth: 1,
  },
});

export default OverlayModal;
