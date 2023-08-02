import { CameraOptions, ImageLibraryOptions, launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Config from 'react-native-config';
import { ReactNativeFile } from 'apollo-upload-client';
// import { BASE_URL } from '@env'; // ! delete?

const IMAGE_MAX_WIDTH = 1000;
const IMAGE_MAX_HEIGHT = 1000;

// TODO: add uploadImage code here
export const takePhoto = async () => {
  // console.log('📸 imageUtils takePhoto:');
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
      options,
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
      return imageFiles;
    }
    return false;
  } catch (error) {
    console.error('❌ takePhoto error:', error);
  }
};

export const choosePhotoFromLibrary = async (maxNumberOfSelectableImages: number, maxWidthOrHeight: number) => {
  // console.log('maxWidthOrHeight:', maxWidthOrHeight);
  // console.log('📸 imageUtils choosePhotoFromLibrary', maxNumberOfSelectableImages);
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
      options,
      // () => {
      //   console.log('📸 imageUtils choosePhotoFromLibrary CALLBACK');
      // },
    );
    // console.log('📸 imageUtils result:', JSON.stringify(result, null, 2));
    // console.log('📸 imageUtils result.didCancel:', result.didCancel);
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
      // console.log('📸 imageFiles length:', JSON.stringify(imageFiles?.length, null, 2));
      // console.log('📸 imageFiles result:', JSON.stringify(imageFiles, null, 2));
      return imageFiles;
    }
    // * if user cancels choosing a photo, return false
    return false;
  } catch (error) {
    console.error('❌ choosePhotoFromLibrary error:', error);
  }
};

export const uploadImage = async (imageFile) => {
  // console.log('uploadImage line 1: imageFile', JSON.stringify(imageFile, null, 2));
  try {
    if (imageFile != null) {
      // const reformattedImageFile = {
      //   uri: isIos ? imageFile.uri.replace('file://', '') : imageFile.uri,
      //   type: imageFile.type,
      //   name: imageFile.name,
      // };
      const data = new FormData();
      // data.append('image', reformattedImageFile);
      data.append('image', imageFile);
      // console.log('uploadImage data:', JSON.stringify(data, null, 2));
      const response = await fetch(`${Config.BASE_URL}/upload`, {
        method: 'post',
        body: data,
        headers: {
          'Content-Type': 'multipart/form-data; ',
        },
      });
      // console.log('1️⃣ response:', JSON.stringify(response, null, 2));
      const responseJson = await response.json();
      // console.log('2️⃣ responseJson:', JSON.stringify(responseJson, null, 2));
      if (responseJson.url) {
        // console.log('✅✅✅ uploadImage UPLOAD SUCCESSFUL ✅✅✅', responseJson.url);
        return responseJson.url;
      }
    } else {
      // console.log('🚨🚨🚨 uploadImage PLEASE SELECT A FILE FIRST 🚨🚨🚨');
    }
  } catch (error) {
    console.error('❌ uploadImage error', error.message);
  }
};
