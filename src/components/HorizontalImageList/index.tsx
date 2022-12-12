import React, { useRef } from 'react';
import { Alert, ImageBackground, Pressable, ScrollView, StyleSheet } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Icon from '../Icon';
import { colors } from '@constants';

// todo: add option to add tags to images

type HorizontalImageListProps = {
  list: any[];
  onAddImage: any;
  onDeleteImage: any;
};

const HorizontalImageList = ({ list, onAddImage, onDeleteImage }: HorizontalImageListProps) => {
  const imagesScrollViewRef = useRef(null);

  const handleScrollToEnd = () => {
    imagesScrollViewRef?.current?.scrollToEnd();
  };

  const onPressImage = async (imageUri: string) => {
    console.log('onPressImage', imageUri);
    // todo: add code -> change image or delete image
    Alert.alert(
      'Delete or Edit?', // ! temp text
      'Choose from options', // ! temp text
      [
        { text: 'Delete', onPress: () => onDeleteImage(imageUri), style: 'destructive' }, // style works only on iOS
        { text: 'Edit', onPress: () => console.log('Edit photo'), style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  // * show camera or library modal
  const onPressNewImageButton = () => {
    console.log('onPressNewImageButton:');
    // toggleCameraOrLibraryModalVisibility();
    Alert.alert(
      'Select Image', // ! temp text
      'Choose from options', // ! temp text
      [
        { text: 'Take Photo', onPress: takePhoto, style: 'default' }, // style works only on iOS
        { text: 'Choose from Library', onPress: chooseFromLibrary, style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  const takePhoto = async () => {
    try {
      console.log('takePhoto:');
      const result = await launchCamera(
        {
          mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
          quality: 0.5, // photo
          cameraType: 'back',
          presentationStyle: 'currentContext',
        },
        () => {
          console.log('takePhoto CALLBACK');
        },
      );
      console.log('result:', JSON.stringify(result, null, 2));
      if (result.didCancel) {
        return;
      }
      // * dynamically update state depending on where it's used
      onAddImage(result.assets[0].uri);
    } catch (error) {
      console.log('❌ takePhoto error:', error);
    }
  };

  const chooseFromLibrary = async () => {
    console.log('chooseFromLibrary');
    try {
      const result = await launchImageLibrary(
        {
          mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
          quality: 0.5, // photo
          selectionLimit: 10, // Only iOS version >= 14 & Android version >= 13 support 0 and also it supports providing any integer value
          presentationStyle: 'currentContext',
        },
        () => {
          console.log('chooseFromLibrary CALLBACK');
        },
      );
      console.log('result:', JSON.stringify(result, null, 2));
      if (result.didCancel) {
        return;
      }
      // * dynamically update state depending on where it's used
      onAddImage(result.assets[0].uri);
    } catch (error) {
      console.log('❌ chooseFromLibrary error:', error);
    }
  };

  return (
    <ScrollView
      ref={imagesScrollViewRef}
      horizontal
      onContentSizeChange={handleScrollToEnd}
      contentContainerStyle={styles.horizontal_scrollable_photos_content_wrapper}
      style={styles.horizontal_scrollable_photos_wrapper}
    >
      {list.map((imageUri) => {
        return (
          <Pressable key={imageUri} onPress={() => onPressImage(imageUri)}>
            <ImageBackground
              source={{ uri: imageUri }}
              resizeMode={'cover'}
              imageStyle={styles.image}
              style={styles.image_background}
            >
              <Icon icon={'clear'} iconStyle={styles.edit_icon} />
            </ImageBackground>
          </Pressable>
        );
      })}
      <Pressable onPress={onPressNewImageButton} style={styles.add_image_button}>
        <Icon icon={'add'} />
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  horizontal_scrollable_photos_wrapper: {
    flexDirection: 'row',
  },
  horizontal_scrollable_photos_content_wrapper: {
    paddingHorizontal: 8,
  },

  // * images
  image_background: {
    height: 100,
    width: 100,
    marginHorizontal: 8,
  },
  image: {
    borderRadius: 10,
  },
  edit_icon: {
    position: 'absolute',
    top: 4,
    right: 4,
  },

  // * add image button
  add_image_button: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    width: 100,
    marginHorizontal: 8,
    backgroundColor: colors.GRAY_LINE_1,
    borderRadius: 10,
  },
});

export default HorizontalImageList;
