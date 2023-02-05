import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { ReactNativeFile } from 'apollo-upload-client';

const IMAGE_MAX_WIDTH = 1000;
const IMAGE_MAX_HEIGHT = 1000;

// TODO: add uploadImage code here
export const takePhoto = async () => {
  try {
    // console.log('📸 imageUtils takePhoto:');
    const result = await launchCamera(
      {
        mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
        maxWidth: IMAGE_MAX_WIDTH,
        maxHeight: IMAGE_MAX_HEIGHT,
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
        maxWidth: IMAGE_MAX_WIDTH,
        maxHeight: IMAGE_MAX_HEIGHT,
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

      // todo: try to call uploadImage for multiple images simultaneously
      const uploadedImageUrls: string[] = [];
      for (const imageFile of imageFiles) {
        const uploadResult = await uploadImage(imageFile);
        uploadedImageUrls.push(uploadResult);
      }
      // console.log(
      //   '📸⭐️ choosePhotoFromLibrary RETURN uploadedImageUrls:',
      //   uploadedImageUrls.length,
      //   JSON.stringify(uploadedImageUrls, null, 2),
      // );
      return uploadedImageUrls;
    }
    // * if user cancels choosing a photo, return false
    return false;
  } catch (error) {
    console.log('📸❌ imageUtils choosePhotoFromLibrary error:', error);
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
      const response = await fetch('https://poopee-server.onrender.com/upload', {
        method: 'post',
        body: data,
        headers: {
          'Content-Type': 'multipart/form-data; ',
        },
      });
      // console.log('1️⃣ response:', JSON.stringify(response, null, 2));
      const responseJson = await response.json();
      console.log('2️⃣ responseJson:', JSON.stringify(responseJson, null, 2));
      if (responseJson.url) {
        console.log('✅✅✅ UPLOAD SUCCESSFUL ✅✅✅', responseJson.url);
        return responseJson.url;
      }
    } else {
      console.log('🚨🚨🚨 PLEASE SELECT A FILE FIRST 🚨🚨🚨');
    }
  } catch (error) {
    console.log('uploadImage error', error);
  }
};
