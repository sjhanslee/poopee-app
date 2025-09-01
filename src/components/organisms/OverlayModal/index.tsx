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
  return (
    <Modal
      animationType={'none'}
      statusBarTranslucent // android only
      transparent={true}
      visible={isVisible}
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
  },
  modal_content_wrapper: {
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
    marginBottom: 12,
  },
  heading_text: {
    fontWeight: '800',
  },
  children_wrapper: {
  },
});

export default OverlayModal;
