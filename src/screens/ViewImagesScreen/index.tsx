import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Gallery from 'react-native-awesome-gallery';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { IconButton } from '@atoms';
import { BOTTOM_INSET, DEVICE_WIDTH } from '@constants';

interface ViewImagesScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

const ViewImagesScreen: React.FC<ViewImagesScreenProps> = ({ navigation, route }) => {
  const { images, initialIndex } = route.params;

  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);

  // * Header-related useEffect
  useEffect(() => {
    navigation.setOptions({
      headerTitle: images.length > 1 ? `${currentIndex + 1}/${images.length}` : '',
    });
  }, [navigation, currentIndex]);

  const onIndexChange = (index: number) => {
    setCurrentIndex(index);
  };

  const onClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.view_images_screen_wrapper}>
      <Gallery
        data={images}
        // renderItem={}
        keyExtractor={(item, index) => index}
        initialIndex={initialIndex}
        // numToRender={}
        emptySpaceWidth={0}
        // doubleTapScale={}
        // doubleTapEnabled={}
        // doubleTapInterval={}
        maxScale={3}
        // pinchEnabled={false} // ! delete
        // disableTransitionOnScaledImage // ! delete
        // hideAdjacentImagesOnScaledImage // ! not sure if working
        // disableVerticalSwipe
        // disableSwipeUp
        loop
        // containerDimensions={}
        // onScaleChange={() => console.log('onScaleChange')}
        // onScaleChangeRange={{start, end}}
        onIndexChange={onIndexChange}
        // onSwipeToClose={() => console.log('onSwipeToClose')}
        onSwipeToClose={onClose}
        // onTap={() => console.log('onTap')}
        // onDoubleTap={() => console.log('onDoubleTap')}
        // onLongPress={() => console.log('onLongPress')}
        // onScaleStart={() => console.log('onScaleStart')}
        // onScaleEnd={() => console.log('onScaleEnd')}
        // onPanStart={() => console.log('onPanStart')}
        style={styles.gallery_wrapper}
      />
      <IconButton
        icon="clear"
        theme="dark_gray"
        hitSlop={{ top: 24, right: 24, bottom: 24, left: 24 }}
        onPress={onClose}
        pressableStyle={styles.exit_button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  view_images_screen_wrapper: {
    flex: 1,
    // borderColor: 'blue',
    // borderWidth: 5,
    // backgroundColor: 'blue',
  },
  gallery_wrapper: {
    // backgroundColor: colors.SECONDARY,
  },
  exit_button: {
    position: 'absolute',
    bottom: BOTTOM_INSET + 12,
    left: DEVICE_WIDTH / 2 - 24,
  },
});

export default ViewImagesScreen;
