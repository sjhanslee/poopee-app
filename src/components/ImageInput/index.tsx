import React from 'react';
import { Alert, ImageBackground, Pressable, StyleSheet } from 'react-native';
import Icon from '../Icon';
import { colors } from '@constants';
import { choosePhotoFromLibrary, takePhoto } from '@utils';

// todo: fix onChangeImage (delete, replace, add) problem -> created onAddImages, onDeleteImage, onReplaceImage as temp solution -> find way to apply onChangeImage for all three actions during refactoring period
// todo: request permission (camera & library) in useEffect

type ImageInputProps = {
  imageUri?: string;
  maxNumberOfSelectableImages?: number;
  // onChangeImage: any;
  onAddImages?: any;
  onDeleteImage?: any;
  onReplaceImage?: any;
};

const ImageInput = ({
  imageUri,
  maxNumberOfSelectableImages = 1,
  // onChangeImage,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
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
        // { text: 'Replace', onPress: onReplaceImage, style: 'default' }, // style works only on iOS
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
    // * image uri is present -> DELETE or REPLACE / no image uri -> ADD
    imageUri ? alertEditingPhotoOption() : alertAddingPhotoOption('add');
  };

  const onPressImageOption = async (action: 'add' | 'replace', option: 'camera' | 'library') => {
    // console.log('👆 ImageInput onPressImageOption action', action.toUpperCase(), 'option:', option.toUpperCase());
    const newImageFiles = await (option === 'camera'
      ? takePhoto()
      : choosePhotoFromLibrary(maxNumberOfSelectableImages));
    // console.log('ImageInput onPressImageOption newImageFiles result:', JSON.stringify(newImageFiles, null, 2));
    if (newImageFiles) {
      if (action === 'add') {
        // console.log('🫁🫁🫁 ADDDDDDDDDDD');
        onAddImages(maxNumberOfSelectableImages === 1 ? newImageFiles[0] : newImageFiles);
      } else {
        // console.log('🫁🫁🫁 REPLACEEEEEEE');
        onReplaceImage(imageUri, newImageFiles[0]);
      }
      // onChangeImage(imageFile);
    }
  };

  return (
    <Pressable
      key={imageUri}
      // onPress={() => onPressImage(imageUri)}
      onPress={onPress}
      style={styles.image_input_wrapper}
    >
      {imageUri ? (
        <ImageBackground
          source={{ uri: imageUri }}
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
  },
  image: {
    // borderRadius: 10,
  },
  edit_icon: {
    position: 'absolute',
    top: 4,
    right: 4,
    // ...defaultStyles.shadow_dark,
  },
});

export default ImageInput;
