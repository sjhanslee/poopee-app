import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, StatusBar, StyleSheet, View } from 'react-native';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { Screen } from '@organisms';
import { colors, DEVICE_WIDTH, isProduction } from '@constants';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';
// import TempDefaultImage from '@images/poopee_button.png';

// TODO: not being used... delete file -> replaced with ViewImagesScreen 3/7/2024

// todo: don't call Image.getSize if you already got the aspect ratio from previous screen
// todo: clear out Image.getSize promise on unmount
// ㄴ for situations where the user leaves the screen before the Image.getSize function is resolved
// todo: work on onError function
// todo: install third-party library to implement horizontal scrollview of images (10/5/2023)

interface ViewImageScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

let timeoutId: NodeJS.Timeout;
const TIMEOUT_DURATION = 15000; // 15 seconds

const ViewImageScreen: React.FC<ViewImageScreenProps> = ({ navigation, route }) => {
  const { t } = useTranslation();

  const { imageUrl } = route.params;

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [imageDimension, setImageDimension] = useState({ width: 0, height: 0 });
  // console.log('isLoading', isLoading, 'errorMessage:', errorMessage);
  // console.log(isLoading, 'ViewImageScreen imageDimension:', JSON.stringify(imageDimension, null, 2));

  // * get dimensions of image
  useEffect(() => {
    // console.log('useEffect Image.getSize');
    setIsLoading(true);
    const onSuccess = (width: number, height: number) => {
      // console.log('Image.getSize onSuccess:', width, height);
      setImageDimension((prevDimension) => {
        const newHeight = (height * DEVICE_WIDTH) / width;
        return { ...prevDimension, height: newHeight };
      });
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
      setErrorMessage(isProduction ? t('common.error_alert_message') : '1️⃣ failed to load within 15 seconds');
    }, TIMEOUT_DURATION);
  }, []);

  useEffect(() => {
    if (errorMessage) {
      Alert.alert(errorMessage, '', [{ text: 'OK', onPress: navigation.goBack }]);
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
    setErrorMessage(isProduction ? t('common.error_alert_message') : '2️⃣ failed to load within 15 seconds');
    clearTimeout(timeoutId);
  };

  return (
    <Screen isContentCentered style={styles.view_image_screen_wrapper}>
      <StatusBar barStyle={'light-content'} />
      <View
      // * need this View in order to centrally align loading indicator with image
      >
        {isLoading && <ActivityIndicator style={styles.loading_indicator} />}
        <Image
          source={{ uri: imageUrl }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          onLoadStart={onLoadStart}
          onLoadEnd={onLoadEnd}
          onError={onError}
          style={[styles.image, { height: imageDimension.height }]}
        />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  view_image_screen_wrapper: {
    backgroundColor: colors.BLACK,
  },
  loading_indicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    zIndex: 1,
  },
  image: {
    width: DEVICE_WIDTH,
  },
});

export default ViewImageScreen;
