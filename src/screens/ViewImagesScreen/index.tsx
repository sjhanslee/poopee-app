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
        keyExtractor={(item, index) => index}
        initialIndex={initialIndex}
        emptySpaceWidth={0}
        maxScale={3}
        loop
        onIndexChange={onIndexChange}
        onSwipeToClose={onClose}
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
  },
  gallery_wrapper: {
  },
  exit_button: {
    position: 'absolute',
    bottom: BOTTOM_INSET + 12,
    left: DEVICE_WIDTH / 2 - 24,
  },
});

export default ViewImagesScreen;
