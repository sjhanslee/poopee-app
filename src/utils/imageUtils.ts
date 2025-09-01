import { CameraOptions, ImageLibraryOptions, launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Config from 'react-native-config';
import { ReactNativeFile } from 'apollo-upload-client';

const IMAGE_MAX_WIDTH = 1000;
const IMAGE_MAX_HEIGHT = 1000;

// TODO: add uploadImage code here
export const takePhoto = async () => {
  try {
    const options: CameraOptions = {
      mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
      maxWidth: IMAGE_MAX_WIDTH,
      maxHeight: IMAGE_MAX_HEIGHT,
      quality: 0.5, // photo
      cameraType: 'back',
      presentationStyle: 'currentContext',
    };
    const result = await launchCamera(
      options
    );

    if (!result.didCancel) {
      const imageFiles = result.assets?.map((image) => {
        const { uri, type, fileName } = image;
        return new ReactNativeFile({
          uri: uri,
          type: type,
          name: fileName, // ! 'picture' ???
        });
      });

      return imageFiles;
    }
    return false;
  } catch (error) {
    console.error('takePhoto error:', error);
  }
};

export const choosePhotoFromLibrary = async (maxNumberOfSelectableImages: number, maxWidthOrHeight: number) => {
  try {
    const options: ImageLibraryOptions = {
      mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
      maxWidth: maxWidthOrHeight,
      maxHeight: maxWidthOrHeight,
      quality: 0.5, // photo
      selectionLimit: maxNumberOfSelectableImages, // Only iOS version >= 14 & Android version >= 13 support 0 and also it supports providing any integer value
      presentationStyle: 'currentContext',
    };
    const result = await launchImageLibrary(
      options
    );
    // * if user chooses a photo(s)
    if (!result.didCancel) {
      const imageFiles = result.assets?.map((image) => {
        const { fileSize, width, height, uri, type, fileName } = image;
        return new ReactNativeFile({
          uri: uri,
          type: type,
          name: fileName, // name doesn't really matter apparently
        });
      });

      return imageFiles;
    }
    // * if user cancels choosing a photo, return false
    return false;
  } catch (error) {
    console.error('❌ choosePhotoFromLibrary error:', error);
  }
};

export const uploadImage = async (imageFile) => {
  try {
    if (imageFile != null) {
      const data = new FormData();
      data.append('image', imageFile);
      const response = await fetch(`${Config.BASE_URL}/upload`, {
        method: 'post',
        body: data,
        headers: {
          'Content-Type': 'multipart/form-data; ',
        },
      });
      const responseJson = await response.json();
      if (responseJson.url) {
        return responseJson.url;
      }
    } else {
    }
  } catch (error) {
    console.error('❌ uploadImage error', error.message);
  }
};
