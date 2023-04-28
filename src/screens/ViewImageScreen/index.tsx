import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StatusBar, StyleSheet } from 'react-native';
import { Screen } from '@organisms';
import { colors, DEVICE_WIDTH } from '@constants';
import TempLoadingImage from '@images/gray_rectangle.png';
// import TempDefaultImage from '@images/poopee_button.png';

// todo: don't call Image.getSize if you already got the aspect ratio from previous screen
// todo: clear out Image.getSize promise on unmount
// ㄴ for situations where the user leaves the screen before the Image.getSize function is resolved
// todo: work on onError function

interface ViewImageScreenProps {
  //
}

const ViewImageScreen = ({ navigation, route }) => {
  const { imageUrl } = route.params;

  const [isLoading, setIsLoading] = useState(false);
  const [imageDimension, setImageDimension] = useState({ width: 0, height: 0 });
  // console.log(isLoading, 'ViewImageScreen imageDimension:', JSON.stringify(imageDimension, null, 2));

  // * get dimensions of image
  useEffect(() => {
    setIsLoading(true);
    const onSuccess = (width, height) => {
      setImageDimension((prevDimension) => {
        const newHeight = (height * DEVICE_WIDTH) / width;
        return { ...prevDimension, height: newHeight };
      });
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
    <Screen isContentCentered style={styles.view_image_screen_wrapper}>
      <StatusBar barStyle={'light-content'} />
      {isLoading && <ActivityIndicator style={styles.loading_indicator} />}
      <Image
        source={{ uri: imageUrl }}
        defaultSource={TempLoadingImage}
        resizeMode={'cover'}
        onLoadEnd={onLoadEnd}
        style={[styles.image, { height: imageDimension.height }]}
      />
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
