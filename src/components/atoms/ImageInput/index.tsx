import React, { useState } from 'react';
import { Alert, ImageBackground, Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut, Layout } from 'react-native-reanimated';
import { openSettings } from 'react-native-permissions';
import Icon from '../Icon';
import { LoadingModal, ViewImageModal } from '@templates';
import { colors, isProduction } from '@constants';
import { useToggle, useTranslation } from '@hooks';
import { choosePhotoFromLibrary, getPermissions, takePhoto, uploadImage } from '@utils';
import TempLoadingImage from '@images/rectangle_gray.png';

// todo: add translations
// todo: fix onChangeImage (delete, replace, add) problem -> created onAddImages, onDeleteImage, onReplaceImage as temp solution -> find way to apply onChangeImage for all three actions during refactoring period
// todo: request permission (camera & photo_library) in useEffect
// todo: refactor onPressOption
// todo: add error handling code in onPressOption (Promise.all)

const DURATION = 200;
const DELAY = 200;

interface ImageInputProps {
  imageUrl?: string | undefined;
  maxNumberOfSelectableImages?: number;
  maxWidthOrHeight?: number;
  isDisabled?: boolean;
  // onChangeImage: any;
  onAddImages?: (imageUrls: string[]) => void;
  onDeleteImage?: ((imageUrl: string) => void) | (() => void);
  onReplaceImage?: (prevImageUrl: string, newImageUrl: string) => void;
  onLongPress?: any;
}

let timeoutId: NodeJS.Timeout;
const TIMEOUT_DURATION: number = 30000; // 30 seconds

const ImageInput = ({
  imageUrl = undefined,
  maxNumberOfSelectableImages = 1,
  maxWidthOrHeight = 1000,
  isDisabled = false,
  // onChangeImage,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onLongPress,
}: ImageInputProps) => {
  const [showViewImageModal, toggleViewImageModal] = useToggle();
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);

  // * ADDING
  const alertAddingPhotoOption = (action: 'add' | 'replace') => {
    Alert.alert(
      t('image_input.add_photo_alert_title'),
      t('image_input.add_photo_alert_message'),
      [
        {
          text: t('image_input.take_photo'),
          onPress: () => onPressOption(action, 'camera'),
          style: 'default',
        }, // style works only on iOS
        {
          text: t('image_input.choose_from_library'),
          onPress: () => onPressOption(action, 'photo_library'),
          style: 'default',
        }, // style works only on iOS
        { text: t('common.cancel'), style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  // * EDITING
  const alertEditingPhotoOption = () => {
    Alert.alert(
      t('image_input.edit_photo_alert_title'),
      t('image_input.edit_photo_alert_message'),
      [
        { text: t('common.delete'), onPress: onDeleteImage, style: 'destructive' }, // style works only on iOS
        { text: t('image_input.replace'), onPress: () => alertAddingPhotoOption('replace'), style: 'default' }, // style works only on iOS
        { text: t('image_input.view_image'), onPress: toggleViewImageModal, style: 'default' }, // style works only on iOS
        { text: t('common.cancel'), style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  // * ONPRESS
  const onPress = () => {
    // * imageUrl is present -> DELETE or REPLACE / no imageUrl -> ADD
    if (imageUrl) {
      alertEditingPhotoOption();
    } else {
      alertAddingPhotoOption('add');
    }
  };

  const onPressOption = async (action: 'add' | 'replace', option: 'camera' | 'photo_library') => {
    try {
      const hasPermission = await getPermissions(option);
      if (hasPermission) {
        const imageFiles =
          option === 'camera'
            ? await takePhoto()
            : await choosePhotoFromLibrary(maxNumberOfSelectableImages, maxWidthOrHeight);
        // TODO: add error handling code
        if (imageFiles) {
          timeoutId = setTimeout(() => {
            Alert.alert(isProduction ? t('common.error_alert_message') : 'Timeout after 30 seconds', '', [
              { text: 'Close', onPress: () => setLoading(false) },
            ]);
          }, TIMEOUT_DURATION);

          setLoading(true);
          const START_TIME = new Date();

          const resultImageUrls = await Promise.all(
            imageFiles.map(async (imageFile, index) => {
              const uploadedImageUrl = await uploadImage(imageFile);
              return uploadedImageUrl;
            }),
          )
            .catch((error) => {
              Alert.alert(
                isProduction
                  ? t('common.error_alert_message')
                  : `ImageInput onPressOption Promise.all error', ${error.message}`,
              );
              return false;
            })
            .finally(() => {
              const END_TIME = new Date();
              const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000;
              setTimeout(() => {
                setLoading(false);
              }, 1000);
              clearTimeout(timeoutId);
            });

          if (resultImageUrls.length > 0) {
            if (action === 'add') {
              onAddImages(resultImageUrls);
            } else {
              onReplaceImage(imageUrl, resultImageUrls[0]);
            }
          }
        }
      } else {
        alertUserToGrantPermission(option);
      }
    } catch (error) {
      console.warn('🗾 Error ImageInput onPressOption', error);
    }
  };

  const alertUserToGrantPermission = (option: 'camera' | 'photo_library') => {
    Alert.alert(
      t(`image_input.no_${option}_permission_alert_title`),
      t(`image_input.no_${option}_permission_alert_message`),
      [
        { text: t('common.go_to_settings'), onPress: openSettings },
        { text: t('common.no_thanks'), style: 'cancel' },
      ],
    );
  };

  return (
    <>
      <Pressable disabled={isDisabled} onPress={onPress} onLongPress={onLongPress} style={styles.image_input_wrapper}>
        {imageUrl ? (
          <Animated.View
            entering={FadeIn.duration(DURATION).delay(DELAY)}
            exiting={FadeOut.duration(DURATION)}
            layout={Layout.duration(DURATION).delay(DELAY)}
            style={{ height: '100%', width: '100%' }}
          >
            <ImageBackground
              source={{ uri: imageUrl }}
              defaultSource={TempLoadingImage}
              resizeMode={'cover'}
              imageStyle={styles.image}
              style={styles.image_background}
            >
              <Icon icon={'clear'} color={colors.DARK_GRAY} iconStyle={styles.edit_icon} />
            </ImageBackground>
          </Animated.View>
        ) : (
          <Icon icon={'add'} color={colors.DARK_GRAY} />
        )}
      </Pressable>
      {imageUrl && showViewImageModal && (
        <ViewImageModal imageUrl={imageUrl} isVisible={showViewImageModal} onClose={toggleViewImageModal} />
      )}
      {loading && <LoadingModal isVisible={loading} opacity={0.5} />}
    </>
  );
};

const styles = StyleSheet.create({
  image_input_wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    width: 100,
    backgroundColor: colors.LIGHTEST_GRAY,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image_background: {
    height: '100%',
  },
  image: {},
  edit_icon: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
});

export default ImageInput;
