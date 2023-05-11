import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Icon, Label, Text } from '@atoms';
import { BottomButton, ImageInputList, TextField } from '@molecules';
import { PlaceCategoriesModal } from '@templates';
import { CategoriesInput } from '@types';
import { useToggle, useTranslation } from '@hooks';
import { colors, fontColors, TEMP_GENERAL_CATEGORIES } from '@constants';
import TempDefaultImage from '@images/gray_rectangle.png';

// todo: merge MainInfo with PlaceInfo after deciding where to put BottomButton (in form component or in each step)
// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: find a way to take multiple photos
// todo: find a way to add multiple photos from library with react-native-image-picker
// todo: work on onPressImage (change image or delete image)
// todo: fix "Warning: Can't perform a React state update on an unmounted component" warning (when quickly moving to another screen)
// ㄴ probs related to Promise in getSubmittedImageSizes
// todo: update submittedImagesDimensions order on onDragEndSubmittedImageInput

interface PlaceInfoProps {
  submittedPlaceFullName: string;
  placeName: string;
  placeAreaName: string | null;
  placeGeneralCategory: string;
  placeSpecificCategory: string | null;
  placeImageUrls: string[];
  onChangePlaceName: (type: 'name' | 'areaName', text: string) => void;
  onUpdateCategories: (generalCategory: string, specificCategory: string | null) => void;
  onAddImages: (imageUrls: string[]) => void;
  onDeleteImage: (selectedImageUrl: string) => void;
  onReplaceImage: (prevImageUrl: string, newImageUrl: string) => void;
  onDragEndImageInput: (updatedImageUrls: string[]) => void; // * STANDARD PLACE
  onNext: () => void;
}

const PlaceInfo = ({
  submittedPlaceFullName,
  placeName,
  placeAreaName,
  placeGeneralCategory,
  placeSpecificCategory,
  placeImageUrls,
  onChangePlaceName,
  onUpdateCategories,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onDragEndImageInput,
  onNext,
}: PlaceInfoProps) => {
  const [showCategoriesModal, toggleCategoriesModal] = useToggle();
  const { t } = useTranslation();

  // const [showNameErrorMessage, setShowNameErrorMessage] = useState(false); // ! delete state? don't think I need it (if I do delete it, logic might get complicated if I were to merge PlaceInfo and MainInfo, though - 4/8/2023)
  // const [showCategoryErrorMessage, setShowCategoryErrorMessage] = useState(false); // ! delete state?
  // const [showPhotosErrorMessage, setShowPhotosErrorMessage] = useState(false); // ! delete state?
  // const [submittedImagesDimensions, setSubmittedImagesDimensions] = useState([]); // [{ width: 0, height: 0 }, { width: 0, height: 0 }]
  // console.log('PlaceInfo submittedImagesDimensions:', JSON.stringify(submittedImagesDimensions, null, 2));

  // * toggling photos error message state
  // useEffect(() => {
  //   setShowPhotosErrorMessage(placeImageUrls.length === 0);
  // }, [placeImageUrls.length]); // ! delete

  // useEffect(() => {
  //   getSubmittedImageSizes();
  // }, []);

  // // todo: convert Promise + then statement to async/await statement (code is from 'https://www.reddit.com/r/reactnative/comments/kvjcfa/comment/gizz1b2/')
  // const getSubmittedImageSizes = () => {
  //   const imageDimensions: { width: number; height: number }[] = [];
  //   const imagePromises = placeImageUrls.map((imageUrl) => {
  //     return new Promise((resolve, reject) => {
  //       Image.getSize(
  //         imageUrl,
  //         (width, height) => {
  //           // successfully got image dimensions
  //           imageDimensions.push({ width, height });
  //           resolve({ url: imageUrl, width, height });
  //         },
  //         () => {
  //           // error case
  //           console.warn(`Error with ${imageUrl}`);
  //           resolve(null);
  //         },
  //       );
  //     });
  //   });
  //   Promise.all(imagePromises).then(() => setSubmittedImagesDimensions(imageDimensions));
  // };

  // // todo: add logic checking if order changed
  // const onDragEndSubmittedImageInput = (updatedImageUrls: string[]) => {
  //   onDragEndImageInput(updatedImageUrls);
  //   // setSubmittedImagesDimensions((prevDimensions) => {
  //   //   return {...prevDimensions, }
  //   // })
  // };

  // // * for submitted images
  // const deleteSubmittedImage = (selectedImageUrl: string, imageIndex: number) => {
  //   // * delete image from placeImageUrls
  //   setPlace((prevInfo) => {
  //     return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl) };
  //   });
  //   // * delete image dimensions from submittedImagesDimensions
  //   setSubmittedImagesDimensions((prevDimensions) => {
  //     return prevDimensions.filter((dimension, index) => index !== imageIndex);
  //   });
  // };

  // const onPressSubmittedImage = (imageUrl: string, imageIndex: number) => {
  //   Alert.alert('Delete', 'Are you sure you want to delete this image?', [
  //     { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
  //     { text: 'Delete', onPress: () => deleteSubmittedImage(imageUrl, imageIndex) },
  //   ]);
  // };

  // * PLACE NAME
  // const onBlurNameField = () => {
  //   setShowNameErrorMessage(!placeName);
  // }; // ! delete?

  // * PLACE CATEGORIES MODAL
  const onPressCancelCategoriesModal = () => {
    // const emptyCategoryFields = !placeGeneralCategory && !placeSpecificCategory; // ! delete?
    // if (emptyCategoryFields) {
    //   setShowCategoryErrorMessage(true);
    // } // ! delete?
    toggleCategoriesModal(); // * close PlaceCategoriesModal
  };

  const onPressDoneCategoriesModal = (selectedCategories: CategoriesInput[]) => {
    const generalCategory = selectedCategories[0].generalCategory;
    const specificCategory = selectedCategories[0].specificCategories[0] || null; // ! could be undefined
    const isDifferentCategory = placeGeneralCategory !== generalCategory || placeSpecificCategory !== specificCategory;
    if (isDifferentCategory) {
      onUpdateCategories(generalCategory, specificCategory);
    }
    toggleCategoriesModal(); // * close PlaceCategoriesModal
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
          value={placeName}
          isRequiredField
          showErrorMessage={!placeName}
          // showErrorMessage={showNameErrorMessage} // ! delete?
          errorMessage={'Please enter a name for this place'}
          onChangeText={(text: string) => onChangePlaceName('name', text)}
          // onBlur={onBlurNameField} // ! delete?
          autoCapitalize={'words'}
        />
        <TextField
          labelText={'Area name'}
          placeholder={'Bryant Park'}
          value={placeAreaName} // !
          onChangeText={(text: string) => onChangePlaceName('areaName', text)}
          autoCapitalize={'words'}
        />

        <View style={styles.category_selection_and_error_message_wrapper}>
          <View style={styles.category_selection_wrapper}>
            <Label
              text={'Category'}
              isRequiredField
              isRedText={!placeSpecificCategory}
              // isRedText={showCategoryErrorMessage} // ! delete?
              wrapperStyle={styles.category_label_text_wrapper}
            />
            <Button
              text={
                placeSpecificCategory
                  ? t(`place_specific_categories.${placeSpecificCategory}`)
                  : placeGeneralCategory
                  ? t(`place_general_categories.${placeGeneralCategory}`)
                  : t('place_info.select_a_category')
                // placeSpecificCategory || placeGeneralCategory || 'Select a category'
                // 'Select a category  Select a category Select a category select'
              }
              iconRight={'chevron_down'}
              buttonType={'text'}
              hideColorChange
              onPress={toggleCategoriesModal}
              buttonStyle={styles.select_category_button}
              textStyle={styles.selected_category_text}
            />
          </View>
          {!placeSpecificCategory && (
            <Text style={styles.error_message}>{t('place_info.specific_category_missing')}</Text>
          )}
          {/* {showCategoryErrorMessage && (
            <Text style={styles.error_message}>
              {'Category input missing (this error message should never show tbh)'}
            </Text> // ! delete?
          )} */}
        </View>

        {showCategoriesModal && (
          <PlaceCategoriesModal
            allCategories={TEMP_GENERAL_CATEGORIES}
            initialSelectedCategories={[
              {
                generalCategory: placeGeneralCategory,
                specificCategories: placeSpecificCategory ? [placeSpecificCategory] : [],
              },
            ]}
            type={'add_place'}
            visible={showCategoriesModal}
            onClose={onPressCancelCategoriesModal}
            onDone={onPressDoneCategoriesModal}
          />
        )}

        <View style={styles.photos_section_wrapper}>
          <Label
            text={t('place_info.photos')}
            isRequiredField
            isRedText={!placeImageUrls.length}
            // isRedText={showPhotosErrorMessage} // ! delete
            wrapperStyle={styles.photos_section_label_wrapper}
          />
          {!placeImageUrls.length && <Text style={styles.error_message}>{t('place_info.photos_error_message')}</Text>}
          {/* {showPhotosErrorMessage && <Text style={styles.error_message}>{'You must add at least one main photo'}</Text>} // ! delete */}
          <Text style={styles.photos_section_description_text}>{t('place_info.photos_description')}</Text>

          <ImageInputList
            imageUrls={placeImageUrls}
            maxNumberOfSelectableImages={3}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            // onDragEndImageInput={onDragEndSubmittedImageInput}
            onDragEndImageInput={onDragEndImageInput}
          />
        </View>

        {/* <View style={styles.photos_section_wrapper}>
          <Label text={'Submitted main photos (imageUrls)'} wrapperStyle={styles.photos_section_label_wrapper} />
          {placeImageUrls.length > 0 ? (
            <ScrollView
              horizontal
              contentContainerStyle={styles.horizontal_scrollable_submitted_images_content_wrapper}
              style={styles.horizontal_scrollable_submitted_images_wrapper}
            >
              {placeImageUrls.map((imageUrl, index) => {
                return (
                  <Pressable
                    key={imageUrl}
                    // onPress={() => onPressSubmittedImage(imageUrl, index)}
                  >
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
        </View> */}
      </ScrollView>
      <BottomButton
        text={t('common.next')}
        isDisabled={!(placeName && placeSpecificCategory && placeImageUrls.length)}
        onPress={onNext}
      />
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
  // horizontal_scrollable_submitted_images_wrapper: {
  //   marginTop: 8,
  // },
  // horizontal_scrollable_submitted_images_content_wrapper: {
  //   paddingHorizontal: 16,
  // },
  // submitted_image: {
  //   width: 300,
  //   height: 200,
  // },
  // icon_clear: {
  //   position: 'absolute',
  //   top: 16,
  //   right: 16,
  //   tintColor: colors.WHITE,
  //   // ...defaultStyles.shadow_dark,
  // },
  // submitted_image_dimensions_wrapper: {
  //   flexDirection: 'row',
  // },
  // submitted_image_width_text: {
  //   marginRight: 16,
  // },
  // // ! temp
  // submitted_image_none_text: {
  //   height: 50,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   // borderColor: 'blue',
  //   // borderWidth: 5,
  // },
  // none_text: {
  //   color: 'red',
  // },
});

// export default memo(PlaceInfo); // works but commenting out
export default PlaceInfo;
