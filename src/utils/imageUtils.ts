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
      const imageFile = new ReactNativeFile({
        uri: result.assets[0].uri,
        type: result.assets[0].type,
        name: 'picture', // ! temp ???
      });
      // console.log('📸 imageUtils imageFile:', JSON.stringify(imageFile, null, 2));
      return imageFile;
    }
    return false;
  } catch (error) {
    console.log('📸❌ takePhoto error:', error);
  }
};

export const choosePhotoFromLibrary = async () => {
  // console.log('📸 imageUtils choosePhotoFromLibrary');
  try {
    const result = await launchImageLibrary(
      {
        mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
        quality: 0.5, // photo
        selectionLimit: 10, // Only iOS version >= 14 & Android version >= 13 support 0 and also it supports providing any integer value
        presentationStyle: 'currentContext',
      },
      // () => {
      //   console.log('📸 imageUtils choosePhotoFromLibrary CALLBACK');
      // },
    );
    // console.log('📸 imageUtils result:', JSON.stringify(result, null, 2));
    // console.log('📸 imageUtils result.didCancel:', result.didCancel);
    if (!result.didCancel) {
      const imageFile = new ReactNativeFile({
        uri: result.assets[0].uri,
        type: result.assets[0].type,
        name: 'picture',
      });
      // console.log('📸 imageUtils imageFile:', JSON.stringify(imageFile, null, 2));
      return imageFile;
    }
    return false;
  } catch (error) {
    console.log('📸❌ imageUtils choosePhotoFromLibrary error:', error);
  }
};
