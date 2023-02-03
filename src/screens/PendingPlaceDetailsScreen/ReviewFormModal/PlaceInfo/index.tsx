import React, { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Icon, ImageInput, Label, Text } from '@atoms';
import { BottomButton, ImageInputList, TextField } from '@molecules';
import { CategorySelectionModal } from '@templates';
import routes from '@routes';
import { BOTTOM_INSET, colors, defaultStyles, fontColors } from '@constants';
import TempDefaultImage from '@images/gray_rectangle.png';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: find a way to take multiple photos
// todo: find a way to add multiple photos from library with react-native-image-picker
// todo: work on onPressImage (change image or delete image)
// todo: fix "Warning: Can't perform a React state update on an unmounted component" warning (when quickly moving to another screen)
// ㄴ probs related to Promise in getSubmittedImageSizes

interface PlaceInfoProps {
  submittedPlaceFullName: string;
  place: any;
  setPlace: (prevInfo: any) => void;
  onPressNext: () => void;
}

const PlaceInfo = ({ submittedPlaceFullName, place, setPlace, onPressNext }: PlaceInfoProps) => {
  const [showNameErrorMessage, setShowNameErrorMessage] = useState(false);
  const [showCategoryErrorMessage, setShowCategoryErrorMessage] = useState(false);
  const [showCategorySelectionModal, setShowCategorySelectionModal] = useState<boolean>(false);
  const [submittedImagesDimensions, setSubmittedImagesDimensions] = useState([]); // [{ width: 0, height: 0 }, { width: 0, height: 0 }]
  // console.log('PlaceInfo submittedImagesDimensions:', JSON.stringify(submittedImagesDimensions, null, 2));

  useEffect(() => {
    // console.log('useEffect');
    getSubmittedImageSizes();
  }, []);

  // todo: convert Promise + then statement to async/await statement (code is from 'https://www.reddit.com/r/reactnative/comments/kvjcfa/comment/gizz1b2/')
  const getSubmittedImageSizes = () => {
    const imageDimensions: { width: number; height: number }[] = [];

    const imagePromises = place.imageUrls.map((imageUrl) => {
      return new Promise((resolve, reject) => {
        Image.getSize(
          imageUrl,
          (width, height) => {
            // successfully got image dimensions
            imageDimensions.push({ width, height });
            resolve({ url: imageUrl, width, height });
          },
          () => {
            // error case
            console.warn(`Error with ${imageUrl}`);
            resolve(null);
          },
        );
      });
    });

    Promise.all(imagePromises).then(() => setSubmittedImagesDimensions(imageDimensions));
  };

  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  // * for new images added by reviewer
  const addImage = (imageFiles: any) => {
    // console.log('PlaceInfo addImage', JSON.stringify(imageFiles, null, 2));
    setPlace((prevInfo) => {
      return { ...prevInfo, images: [...prevInfo.images, ...imageFiles] };
    });
  };
  const deleteImage = (imageUri: string) => {
    // console.log('PlaceInfo deleteImage', imageUri);
    setPlace((prevInfo) => {
      return { ...prevInfo, images: prevInfo.images.filter((image) => image.uri !== imageUri) };
    });
  };
  const replaceImage = (prevImageUri: string, newImageFile: any) => {
    // console.log('💋PlaceInfo replaceImage', newImageFile);
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.images.findIndex((image) => image.uri === prevImageUri);
      updatedInfo.images[index] = newImageFile;
      // updatedInfo.images[index].uri = newImageFile.uri; // ! not sure if this is better -> kinda risky since we're assuming that 'name' and 'type' is the same for all image files
      return updatedInfo;
    });
  };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageFiles) => {
    // console.log('onDragEndImageInput updatedImageFiles:', JSON.stringify(updatedImageFiles, null, 2));
    setPlace((prevInfo) => {
      return { ...prevInfo, images: updatedImageFiles };
    });
  };

  // * for submitted images
  const deleteSubmittedImage = (imageUri: string, imageIndex: number) => {
    // * delete image from place.imageUrls
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== imageUri) };
    });
    // * delete image dimensions from submittedImagesDimensions
    setSubmittedImagesDimensions((prevDimensions) => {
      return prevDimensions.filter((dimension, index) => index !== imageIndex);
    });
  };

  const onBlurNameField = () => {
    setShowNameErrorMessage(!place.name);
  };

  const onPressSubmittedImage = (imageUri: string, imageIndex: number) => {
    Alert.alert('Delete', 'Are you sure you want to delete this image?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Delete', onPress: () => deleteSubmittedImage(imageUri, imageIndex) },
    ]);
  };

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <View style={styles.submitted_place_name_wrapper}>
          <Label text={'Submitted place name'} wrapperStyle={styles.submitted_place_name_label} />
          <Text>{submittedPlaceFullName}</Text>
        </View>
        <TextField
          labelText={'Name'}
          placeholder={'New York Public Library'}
          value={place.name}
          isRequiredField
          showErrorMessage={showNameErrorMessage}
          errorMessage={'Please enter a name for this place'}
          onChangeText={(text: string) => setPlace((prevInfo) => ({ ...prevInfo, name: text }))}
          onBlur={onBlurNameField}
          autoCapitalize={'words'}
        />
        <TextField
          labelText={'Area name'}
          placeholder={'Bryant Park'}
          value={place.areaName}
          onChangeText={(text: string) => setPlace((prevInfo) => ({ ...prevInfo, areaName: text }))}
          autoCapitalize={'words'}
        />

        <View style={styles.category_selection_and_error_message_wrapper}>
          <View style={styles.category_selection_wrapper}>
            <Label
              text={'Category'}
              isRequiredField
              isRedText={showCategoryErrorMessage}
              wrapperStyle={styles.category_label_text_wrapper}
            />
            <Button
              text={
                place.specificCategory || place.generalCategory || 'Select a category'
                // 'Select a category  Select a category Select a category select'
              }
              buttonType={'text'}
              iconRight={'chevron_down'}
              onPress={toggleCategorySelectionModalVisibility}
              buttonStyle={styles.select_category_button}
              textStyle={styles.selected_category_text}
            />
          </View>
          {!place.specificCategory && <Text style={styles.error_message}>{'Specific category missing'}</Text>}
          {showCategoryErrorMessage && (
            <Text style={styles.error_message}>
              {'Category input missing (this error message should never show tbh)'}
            </Text>
          )}
        </View>

        {showCategorySelectionModal && (
          <CategorySelectionModal
            currentGeneralCategory={place.generalCategory}
            currentSpecificCategory={place.specificCategory}
            isVisible={showCategorySelectionModal}
            toggleVisibility={toggleCategorySelectionModalVisibility}
            setPlace={setPlace}
            setShowCategoryErrorMessage={setShowCategoryErrorMessage}
          />
        )}

        <View style={styles.photos_section_wrapper}>
          <Label text={'Submitted main photos (imageUrls)'} wrapperStyle={styles.photos_section_label_wrapper} />
          {place.imageUrls.length > 0 ? (
            <ScrollView
              horizontal
              contentContainerStyle={styles.horizontal_scrollable_submitted_images_content_wrapper}
              style={styles.horizontal_scrollable_submitted_images_wrapper}
            >
              {place.imageUrls.map((imageUrl, index) => {
                // console.log('🔥 imageUrl:', imageUrl);
                return (
                  <Pressable key={imageUrl} onPress={() => onPressSubmittedImage(imageUrl, index)}>
                    <Image source={{ uri: imageUrl }} defaultSource={TempDefaultImage} style={styles.submitted_image} />
                    <Icon icon={'clear'} iconStyle={styles.icon_clear} />
                    <View style={styles.submitted_image_dimensions_wrapper}>
                      <Text style={styles.submitted_image_width_text}>
                        w: {submittedImagesDimensions[index]?.width}
                      </Text>
                      <Text>h: {submittedImagesDimensions[index]?.height}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          ) : (
            <View style={styles.submitted_image_none_text}>
              <Text type={'heading'} style={styles.none_text}>
                NONE
              </Text>
            </View>
          )}
        </View>

        <View style={styles.photos_section_wrapper}>
          <Label text={'New main photos (images)'} wrapperStyle={styles.photos_section_label_wrapper} />
          <Text style={styles.photos_section_description_text}>
            Upload representative photos of the place (exterior, interior, etc.)
          </Text>

          <ImageInputList
            imageFiles={place.images}
            // imageFiles={place.imageUrls}
            maxNumberOfSelectableImages={3}
            onAddImages={addImage}
            onDeleteImage={deleteImage}
            onReplaceImage={replaceImage}
            onDragEndImageInput={onDragEndImageInput}
          />
        </View>
      </ScrollView>
      <BottomButton text={'Next'} isDisabled={!(place.name && place.generalCategory)} onPress={onPressNext} />
    </>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    //
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    // * no need for paddingBottom (photos_section_wrapper already has marginBottom)
  },

  submitted_place_name_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: colors.WHITE,
  },
  submitted_place_name_label: {
    marginBottom: 4,
  },

  category_selection_and_error_message_wrapper: {
    marginBottom: 24,
  },
  category_selection_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  category_label_text_wrapper: {
    marginHorizontal: 16,
  },
  select_category_button: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  selected_category_text: {
    flex: 1,
    textAlign: 'right',
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },

  photos_section_wrapper: {
    marginBottom: 24,
  },
  photos_section_label_wrapper: {
    marginHorizontal: 16,
  },
  photos_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },

  // * submitted photos
  horizontal_scrollable_submitted_images_wrapper: {
    marginTop: 8,
  },
  horizontal_scrollable_submitted_images_content_wrapper: {
    paddingHorizontal: 16,
  },
  submitted_image: {
    width: 300,
    height: 200,
  },
  icon_clear: {
    position: 'absolute',
    top: 16,
    right: 16,
    tintColor: colors.WHITE,
    ...defaultStyles.shadow_dark,
  },
  submitted_image_dimensions_wrapper: {
    flexDirection: 'row',
  },
  submitted_image_width_text: {
    marginRight: 16,
  },

  // ! temp
  submitted_image_none_text: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  none_text: {
    color: 'red',
  },
});

// export default memo(PlaceInfo); // works but commenting out
export default PlaceInfo;
