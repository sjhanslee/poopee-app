import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, View } from 'react-native';
import { Label } from '@atoms';
import { OverlayModal } from '@organisms';
import { DEVICE_WIDTH, fontColors, isProduction } from '@constants';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/gray_rectangle.png';

// todo: clear out Image.getSize promise on unmount

interface ViewImageModalProps {
  imageUrl: string;
  isVisible: boolean;
  onClose: () => void;
}

let timeoutId: NodeJS.Timeout;
const TIMEOUT_DURATION = 15000; // 15 seconds

const ViewImageModal: React.FC<ViewImageModalProps> = ({ imageUrl, isVisible, onClose }) => {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [imageDimension, setImageDimension] = useState<{ width: number; height: number }>({ width: 0, height: 0 }); // * actual image dimension
  // console.log('isLoading:', isLoading, 'imageDimension:', imageDimension);

  // * modified image height (to fit inside modal). Used '||' operator since the initial value is NaN
  const modifiedHeight: number = (imageDimension.height * (DEVICE_WIDTH - 32)) / imageDimension.width || 0;
  const showLowPhotoQualityStatus: boolean =
    imageDimension.width > 0 &&
    imageDimension.width < 1000 &&
    imageDimension.height > 0 &&
    imageDimension.height < 1000;

  // * get dimensions of image
  useEffect(() => {
    setIsLoading(true);
    const onSuccess = (width, height) => {
      // console.log('Image.getSize onSuccess:', width, height);
      setImageDimension({ width, height });
    };
    const onError = (err) => {
      // console.log('Image.getSize onError:');
      clearTimeout(timeoutId);
      setIsLoading(false);
      setErrorMessage(
        isProduction
          ? t('common.error_alert_message')
          : `ViewImageScreen error: ${err.message}. Most likely an invalid URL`,
      );
    };
    Image.getSize(imageUrl, onSuccess, onError);

    // return () => {}
  }, []);

  useEffect(() => {
    // console.log('useEffect timeoutId:');
    timeoutId = setTimeout(() => {
      // console.log('HELLO');
      setIsLoading(false);
      setErrorMessage('1️⃣ failed to load within 15 seconds');
    }, TIMEOUT_DURATION);
  }, []);

  useEffect(() => {
    if (errorMessage) {
      Alert.alert(errorMessage, '', [{ text: 'OK', onPress: onClose }]);
    }
  }, [errorMessage]);

  const onLoadStart = () => {
    // console.log('onLoadStart:');
  };

  // * invoked when loading either succeeds or fails
  const onLoadEnd = () => {
    // console.log('onLoadEnd:');
    clearTimeout(timeoutId);
    setIsLoading(false);
    // setErrorMessage(null);
  };

  const onError = () => {
    // console.log('onError:');
    setIsLoading(false);
    setErrorMessage('2️⃣ failed to load within 15 seconds');
    clearTimeout(timeoutId);
  };

  return (
    <OverlayModal
      title={`w: ${imageDimension.width}, h: ${imageDimension.height}`}
      isVisible={isVisible}
      onClose={onClose}
    >
      <>{isLoading && <ActivityIndicator style={styles.loading_indicator} />}</>
      <>
        {showLowPhotoQualityStatus && (
          <Label text={'LOW QUALITY PHOTO'} isRedText wrapperStyle={styles.warning_text_wrapper} />
        )}
      </>
      <Image
        source={{ uri: imageUrl }}
        defaultSource={TempLoadingImage}
        resizeMode={'cover'}
        onLoadStart={onLoadStart}
        onLoadEnd={onLoadEnd}
        onError={onError}
        style={[styles.image, { height: modifiedHeight }]}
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
  warning_text_wrapper: {
    marginLeft: 16,
    marginBottom: 12,
  },
  image: {
    // width: DEVICE_WIDTH,
  },
  bottom_wrapper: {
    height: 20,
  },
});

export default ViewImageModal;
