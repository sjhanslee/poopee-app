import React, { useEffect } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Icon from '../Icon';
import Text from '../Text';

// todo: fix problem where dim background doesn't cover Header of FullscreenModal (FormModal)
// in the meantime, use Alert instead

type CameraOrLibraryModalProps = {
  isVisible: boolean;
  onClose: () => void;
};

const CameraOrLibraryModal = ({ isVisible, onClose }: CameraOrLibraryModalProps) => {
  console.log('isVisible:', isVisible);

  useEffect(() => {
    console.log('✅CameraOrLibraryModal mount');
    return () => console.log('❌CameraOrLibraryModal unmount');
  }, []);

  const onPressCamera = async () => {
    console.log('onPressCamera');
  };

  const onPressLibrary = async () => {
    console.log('onPressLibrary');
  };

  if (!isVisible) {
    return null;
  }

  return (
    <>
      <View
        onTouchEnd={onClose}
        style={{
          // position: 'absolute',
          // right: 0,
          // left: 0,
          // top: 0,
          // bottom: 0,
          flex: 1,
          backgroundColor: 'red',
          opacity: 0.5,
          borderColor: 'blue',
          borderWidth: 5,
        }}
      />
      <Modal
        animationType={'slide'}
        statusBarTranslucent // android only
        transparent={true}
        visible={isVisible}
        onTouchEnd={() => console.log('TouchEnd Modal')}
        // onRequestClose={() => {
        //   Alert.alert('Modal has been closed.');
        //   setModalVisible(!modalVisible);
        // }}
      >
        <View style={styles.modal_content_wrapper}>
          <Pressable onPress={onPressCamera} style={styles.button}>
            <Icon icon={'add'} iconStyle={styles.icon} />
            <Text>Camera</Text>
          </Pressable>
          <Pressable onPress={onPressLibrary} style={styles.button}>
            <Icon icon={'add'} iconStyle={styles.icon} />
            <Text>Library</Text>
          </Pressable>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
  modal_content_wrapper: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: 'white',
    opacity: 0.5,
    borderColor: 'black',
    borderWidth: 1,
  },
  button: {
    flex: 1,
    // justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    borderColor: 'green',
    borderWidth: 1,
  },
  icon: {
    marginBottom: 8,
    borderColor: 'purple',
    borderWidth: 1,
  },
});

export default CameraOrLibraryModal;
