import React from 'react';
import { Alert, ImageBackground, Pressable, StyleSheet } from 'react-native';
import Icon from '../Icon';
import { colors } from '@constants';
import { choosePhotoFromLibrary, takePhoto } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';

// todo: fix onChangeImage (delete, replace, add) problem -> created onAddImages, onDeleteImage, onReplaceImage as temp solution -> find way to apply onChangeImage for all three actions during refactoring period
// todo: request permission (camera & library) in useEffect
// todo: refactor onPressImageOption

type ImageInputProps = {
  imageUrl?: string | undefined;
  maxNumberOfSelectableImages?: number;
  isDisabled?: boolean;
  // onChangeImage: any;
  onAddImages?: any;
  onDeleteImage?: any;
  onReplaceImage?: any;
  onLongPress?: any;
};

const ImageInput = ({
  imageUrl = undefined,
  maxNumberOfSelectableImages = 1,
  isDisabled = false,
  // onChangeImage,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onLongPress,
}: ImageInputProps) => {
  const alertAddingPhotoOption = (action: 'add' | 'replace') => {
    // console.log('alertAddingPhotoOption:');
    Alert.alert(
      'Select Image', // ! temp text
      'Choose from options', // ! temp text
      [
        { text: 'Take Photo', onPress: () => onPressImageOption(action, 'camera'), style: 'default' }, // style works only on iOS
        { text: 'Choose from Library', onPress: () => onPressImageOption(action, 'library'), style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  const alertEditingPhotoOption = () => {
    // console.log('alertEditingPhotoOption:');
    Alert.alert(
      'Delete or Replace?', // ! temp text
      'Choose from options', // ! temp text (Are you sure you want to delete this image?)
      [
        { text: 'Delete', onPress: onDeleteImage, style: 'destructive' }, // style works only on iOS
        // { text: 'Delete', onPress: () => onChangeImage('delete'), style: 'destructive' }, // style works only on iOS
        { text: 'Replace', onPress: () => alertAddingPhotoOption('replace'), style: 'default' }, // style works only on iOS
        // { text: 'Replace', onPress: () => onChangeImage('replace'), style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  const onPress = () => {
    // console.log('ImageInput onPress line 1');
    // * imageUrl is present -> DELETE or REPLACE / no imageUrl -> ADD
    if (imageUrl) {
      alertEditingPhotoOption();
    } else {
      alertAddingPhotoOption('add');
    }
    // imageUrl ? alertEditingPhotoOption() : alertAddingPhotoOption('add');
  };

  const onPressImageOption = async (action: 'add' | 'replace', option: 'camera' | 'library') => {
    // console.log('👆 ImageInput onPressImageOption action', action.toUpperCase(), 'option:', option.toUpperCase());
    const newImageUrls = await (option === 'camera'
      ? takePhoto()
      : choosePhotoFromLibrary(maxNumberOfSelectableImages));

    // console.log('ImageInput onPressImageOption newImageUrls result:', JSON.stringify(newImageUrls, null, 2));
    if (newImageUrls) {
      if (action === 'add') {
        // console.log('🫁🫁🫁 ADDDDDDDDDDD');
        onAddImages(maxNumberOfSelectableImages === 1 ? newImageUrls[0] : newImageUrls);
      } else {
        // console.log('🫁🫁🫁 REPLACEEEEEEE');
        onReplaceImage(imageUrl, newImageUrls[0]);
      }
      // onChangeImage(imageFile);
    }
  };

  return (
    <Pressable
      disabled={isDisabled}
      // onPress={() => onPressImage(imageUrl)}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.image_input_wrapper}
    >
      {imageUrl ? (
        <ImageBackground
          source={{ uri: imageUrl }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          imageStyle={styles.image}
          style={styles.image_background}
        >
          <Icon icon={'clear'} iconStyle={styles.edit_icon} />
        </ImageBackground>
      ) : (
        <Icon icon={'add'} />
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  image_input_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    width: 100,
    backgroundColor: colors.GRAY_LINE_1,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image_background: {
    height: '100%',
    width: '100%',
    // marginHorizontal: 8,
    // borderColor: 'blue',
    // borderWidth: 2,
  },
  image: {
    // borderRadius: 10,
    // borderColor: 'red',
    // borderWidth: 2,
  },
  edit_icon: {
    position: 'absolute',
    top: 4,
    right: 4,
    // ...defaultStyles.shadow_dark,
  },
});

export default ImageInput;
