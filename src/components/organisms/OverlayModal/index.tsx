import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Heading, IconButton } from '@atoms';
import { colors, defaultStyles } from '@constants';

// todo: work on component
// todo (after MVP): find out how to make animationType = 'fade' for dark background, and 'slide' for modal content

interface OverlayModalProps {
  title?: string;
  isVisible: boolean;
  children: JSX.Element | JSX.Element[];
  onClose: () => void;
}

const OverlayModal = ({ title, isVisible, children, onClose }: OverlayModalProps) => {
  // console.log('OverlayModal title:', title);
  return (
    <Modal
      animationType={'none'}
      statusBarTranslucent // android only
      transparent={true}
      visible={isVisible}
      // onRequestClose={() => {
      //   Alert.alert('Modal has been closed.');
      //   setModalVisible(!modalVisible);
      // }}
    >
      <Pressable onPress={onClose} style={styles.dark_background}>
        <View onStartShouldSetResponder={() => true} style={styles.modal_content_wrapper}>
          {title && (
            <View style={styles.header_wrapper}>
              <Heading text={title} textType={'heading_medium'} style={styles.heading_text} />
              <IconButton icon={'clear'} buttonType={'text'} onPress={onClose} />
            </View>
          )}
          <View style={styles.children_wrapper}>{children}</View>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  dark_background: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#434343aa', // ! temp
    // borderColor: 'green',
    // borderWidth: 5,
    // backgroundColor: colors.BLACK, // ! delete
    // opacity: 0.5, // ! delete
  },
  modal_content_wrapper: {
    // maxHeight: DEVICE_HEIGHT - 100, // ! temp value
    marginHorizontal: 16,
    backgroundColor: colors.WHITE,
    borderRadius: 15,
    ...defaultStyles.shadow_dark,
    overflow: 'hidden',
  },
  header_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16, // 12
    marginHorizontal: 16,
    // marginRight: 4,
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  heading_text: {
    // marginLeft: 16,
    fontWeight: '800',
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  children_wrapper: {
    // maxHeight: DEVICE_HEIGHT - 200, // ! uncomment if needed // ! temp value
    // borderColor: 'blue',
    // borderWidth: 5,
  },
});

export default OverlayModal;
