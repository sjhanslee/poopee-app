import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, View } from 'react-native';
import { OverlayModal } from '@organisms';
import { DEVICE_WIDTH } from '@constants';
import TempLoadingImage from '@images/gray_rectangle.png';

// todo: clear out Image.getSize promise on unmount

interface ViewImageModalProps {
  imageUrl: string;
  isVisible: boolean;
  onClose: () => void;
}

const ViewImageModal = ({ imageUrl, isVisible, onClose }: ViewImageModalProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [imageHeight, setImageHeight] = useState(0);
  const [imageDimension, setImageDimension] = useState({ width: 0, height: 0 });
  // console.log('isLoading:', isLoading, 'imageHeight:', imageHeight, 'imageDimension:', imageDimension);

  // * get dimensions of image
  useEffect(() => {
    setIsLoading(true);
    const onSuccess = (width, height) => {
      const newHeight = (height * (DEVICE_WIDTH - 32)) / width;
      setImageHeight(newHeight);
      setImageDimension({ width, height });
    };
    const onError = () => {};
    Image.getSize(imageUrl, onSuccess, onError);

    // return () => {}
  }, []);

  // * invoked when loading either succeeds or fails
  const onLoadEnd = () => {
    setIsLoading(false);
  };

  return (
    <OverlayModal
      title={`w: ${imageDimension.width}, h: ${imageDimension.height}`}
      isVisible={isVisible}
      onClose={onClose}
    >
      <>{isLoading && <ActivityIndicator style={styles.loading_indicator} />}</>
      {/* {imageDimension.width < 1000 && imageDimension.height < 1000 && (
        <Text style={styles.warning_text}>TOO SMALL</Text>
      )} */}
      <Image
        source={{ uri: imageUrl }}
        defaultSource={TempLoadingImage}
        resizeMode={'cover'}
        onLoadEnd={onLoadEnd}
        style={[styles.image, { height: imageHeight }]}
      />
      <View // ! view added temporarily to prevent borderRadius in image
        style={styles.bottom_wrapper}
      />
    </OverlayModal>
  );
};

const styles = StyleSheet.create({
  loading_indicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 1,
  },
  // warning_text: {
  //   color: fontColors.RED,
  // },
  image: {
    // width: DEVICE_WIDTH,
  },
  bottom_wrapper: {
    height: 20,
  },
});

export default ViewImageModal;
