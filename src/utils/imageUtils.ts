import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ReactNativeFile } from 'apollo-upload-client';

export const takePhoto = async () => {
  try {
    // console.log('📸 imageUtils takePhoto:');
    const result = await launchCamera(
      {
        mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
        quality: 0.5, // photo
        cameraType: 'back',
        presentationStyle: 'currentContext',
      },
      // () => {
      //   console.log('📸 imageUtils takePhoto CALLBACK');
      // },
    );
    // console.log('📸 imageUtils result:', JSON.stringify(result, null, 2));
    // console.log('📸 imageUtils result.didCancel:', result.didCancel);
    if (!result.didCancel) {
      const imageFiles = result.assets?.map((image) => {
        const { uri, type, fileName } = image;
        return new ReactNativeFile({
          uri: uri,
          type: type,
          name: fileName, // ! 'picture' ???
        });
      });
      // console.log('📸 imageUtils imageFiles:', JSON.stringify(imageFiles, null, 2));
      return imageFiles; // * will always be an array with one image file object for now (array length will always be 1)
    }
    return false;
  } catch (error) {
    console.log('📸❌ imageUtils takePhoto error:', error);
  }
};

export const choosePhotoFromLibrary = async (maxNumberOfSelectableImages: number) => {
  // console.log('📸 imageUtils choosePhotoFromLibrary', maxNumberOfSelectableImages);
  try {
    const result = await launchImageLibrary(
      {
        mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
        quality: 0.5, // photo
        selectionLimit: maxNumberOfSelectableImages, // Only iOS version >= 14 & Android version >= 13 support 0 and also it supports providing any integer value
        presentationStyle: 'currentContext',
      },
      // () => {
      //   console.log('📸 imageUtils choosePhotoFromLibrary CALLBACK');
      // },
    );
    // console.log('📸 imageUtils result:', JSON.stringify(result, null, 2));
    // console.log('📸 imageUtils result.didCancel:', result.didCancel);
    if (!result.didCancel) {
      const imageFiles = result.assets?.map((image) => {
        const { uri, type, fileName } = image;
        return new ReactNativeFile({
          uri: uri,
          type: type,
          name: fileName, // ! 'picture' ???
        });
      });
      // console.log('📸 imageUtils imageFiles:', JSON.stringify(imageFiles, null, 2));
      return imageFiles;
    }
    return false;
  } catch (error) {
    console.log('📸❌ imageUtils choosePhotoFromLibrary error:', error);
  }
};
