import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Label, Text } from '@atoms';
import { BottomButton, ImageInputList, TextField } from '@molecules';
import { PlaceCategoriesModal } from '@templates';
import { CategoriesInput } from '@types';
import { colors, fontColors, TEMP_GENERAL_CATEGORIES } from '@constants';
// import TempDefaultImage from '@images/gray_rectangle.png';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: find a way to take multiple photos
// todo: find a way to add multiple photos from library with react-native-image-picker
// todo: work on onPressImage (change image or delete image)
// todo: fix "Warning: Can't perform a React state update on an unmounted component" warning (when quickly moving to another screen)
// ㄴ probs related to Promise in getSubmittedImageSizes
// todo: update submittedImagesDimensions order on onDragEndSubmittedImageInput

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

  // useEffect(() => {
  //   getSubmittedImageSizes();
  // }, []);

  // todo: convert Promise + then statement to async/await statement (code is from 'https://www.reddit.com/r/reactnative/comments/kvjcfa/comment/gizz1b2/')
  // const getSubmittedImageSizes = () => {
  //   const imageDimensions: { width: number; height: number }[] = [];
  //   const imagePromises = place.imageUrls.map((imageUrl) => {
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

  // * PLACE NAME
  const onBlurNameField = () => {
    setShowNameErrorMessage(!place.name);
  };

  // * CATEGORY SELECTION MODAL
  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  const onPressCancelCategorySelectionModal = () => {
    console.log('onPressCancelCategorySelectionModal:');
    const emptyCategoryFields = !place.generalCategory && !place.specificCategory;
    if (emptyCategoryFields) {
      setShowCategoryErrorMessage(true); // ! delete
    }
    toggleCategorySelectionModalVisibility(); // * close PlaceCategoriesModal
  };

  const onPressDoneCategoriesModal = (selectedCategories: CategoriesInput[]) => {
    const generalCategory = selectedCategories[0].generalCategory;
    const specificCategory = selectedCategories[0].specificCategories[0];
    const isDifferentCategory =
      place.generalCategory !== generalCategory || place.specificCategory !== specificCategory;
    if (isDifferentCategory) {
      setPlace((prevPlace) => ({ ...prevPlace, generalCategory, specificCategory }));
    }
    toggleCategorySelectionModalVisibility(); // * close PlaceCategoriesModal
  };

  // * PLACE IMAGES
  const onAddImages = (imageUrls: string[]) => {
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: [...prevInfo.imageUrls, ...imageUrls] };
    });
  };

  const onDeleteImage = (selectedImageUrl: string) => {
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl) };
    });
  };

  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    // console.log('onReplaceImage: FROM', prevImageUrl); // 문제없음
    // console.log('onReplaceImage:   TO', newImageUrl); // 문제없음
    setPlace((prevInfo) => {
      // const updatedInfo = { ...prevInfo };
      // const index = prevInfo.imageUrls.indexOf(prevImageUrl);
      // console.log('onReplaceImage index:', index); // 문제없음
      // console.log('onReplaceImage updatedInfo.imageUrls[index]: BEFORE', updatedInfo.imageUrls[index]);
      // updatedInfo.imageUrls[index] = newImageUrl; // TODO: find out why this isn't changing the state (updatedInfo.imageUrls[index] = newImageUrl)
      // console.log('onReplaceImage updatedInfo.imageUrls[index]:  AFTER', updatedInfo.imageUrls[index]);
      // return updatedInfo;
      // * will stick with this solution for now
      const index = prevInfo.imageUrls.indexOf(prevImageUrl);
      const updatedImageUrls = [...prevInfo.imageUrls];
      updatedImageUrls.splice(index, 1, newImageUrl); // splice(start, deleteCount, item)
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // // todo: add logic checking if order changed
  // const onDragEndSubmittedImageInput = (updatedImageUrls: string[]) => {
  //   onDragEndImageInput(updatedImageUrls);
  //   // setSubmittedImagesDimensions((prevDimensions) => {
  //   //   return {...prevDimensions, }
  //   // })
  // };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageUrls: string[]) => {
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // // * for submitted images
  // const deleteSubmittedImage = (selectedImageUrl: string, imageIndex: number) => {
  //   // * delete image from place.imageUrls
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
              iconRight={'chevron_down'}
              buttonType={'text'}
              hideColorChange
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
          <PlaceCategoriesModal
            allCategories={TEMP_GENERAL_CATEGORIES}
            initialSelectedCategories={[
              { generalCategory: place.generalCategory, specificCategories: [place.specificCategory] },
            ]}
            type={'add_place'}
            visible={showCategorySelectionModal}
            onClose={onPressCancelCategorySelectionModal}
            onDone={onPressDoneCategoriesModal}
          />
        )}

        {/* <View style={styles.photos_section_wrapper}>
          <Label text={'Submitted main photos (imageUrls)'} wrapperStyle={styles.photos_section_label_wrapper} />
          {place.imageUrls.length > 0 ? (
            <ScrollView
              horizontal
              contentContainerStyle={styles.horizontal_scrollable_submitted_images_content_wrapper}
              style={styles.horizontal_scrollable_submitted_images_wrapper}
            >
              {place.imageUrls.map((imageUrl, index) => {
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
        </View> */}

        <View style={styles.photos_section_wrapper}>
          <Label text={'Photos'} wrapperStyle={styles.photos_section_label_wrapper} />
          <Text style={styles.photos_section_description_text}>
            Upload representative photos of the place (exterior, interior, etc.)
          </Text>

          <ImageInputList
            imageUrls={place.imageUrls}
            maxNumberOfSelectableImages={3}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            // onDragEndImageInput={onDragEndSubmittedImageInput}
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
  //   ...defaultStyles.shadow_dark,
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
