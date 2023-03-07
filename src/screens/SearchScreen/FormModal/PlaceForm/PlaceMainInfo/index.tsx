import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Label, Text } from '@atoms';
import { TextField, ImageInputList } from '@molecules';
import { PlaceCategoriesModal } from '@templates';
import { CategoriesInput } from '@types';
import { BOTTOM_INSET, fontColors, TEMP_GENERAL_CATEGORIES } from '@constants';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: work on onPressImage (change image or delete image)

interface PlaceMainInfoProps {
  place: any;
  setPlace: (prevInfo: any) => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;
}

const PlaceMainInfo = ({
  place,
  setPlace,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,
}: PlaceMainInfoProps) => {
  const [showCategorySelectionModal, setShowCategorySelectionModal] = useState<boolean>(false);

  // * PLACE CATEGORIES MODAL
  const toggleCategorySelectionModalVisibility = () => {
    setShowCategorySelectionModal((prevState) => !prevState);
  };

  const onPressCancelCategorySelectionModal = () => {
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
      showCategoryErrorMessage && setShowCategoryErrorMessage(false); // ! delete
    }
    toggleCategorySelectionModalVisibility(); // * close PlaceCategoriesModal
  };

  // * use this code if user can only add one image
  // const onAddImage = (imageUrl: string) => setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [imageUrl] }));
  // const onDeleteImage = () => setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [] }));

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
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.imageUrls.indexOf(prevImageUrl);
      updatedInfo.imageUrls[index] = newImageUrl;
      return updatedInfo;
    });
  };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageUrls: string[]) => {
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  const onBlurNameField = () => {
    setShowNameErrorMessage(!place.name);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <TextField
        labelText={'Place name'}
        placeholder={'New York Public Library - Bryant Park'}
        value={place.name}
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this place'}
        onChangeText={(text: string) => setPlace((prevInfo) => ({ ...prevInfo, name: text }))}
        onBlur={onBlurNameField}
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
        {showCategoryErrorMessage && (
          <Text style={styles.error_message}>{'Please select a category for this place'}</Text>
        )}
      </View>

      {showCategorySelectionModal && (
        <PlaceCategoriesModal
          // todo: refactor
          allCategories={TEMP_GENERAL_CATEGORIES.map((category) => {
            const isPublic = category.name === 'public';
            return {
              ...category,
              specificCategories: isPublic
                ? [
                    ...category.specificCategories.filter(
                      (specificCategory) => specificCategory.name !== 'public_restroom',
                    ),
                    { name: 'other' },
                  ]
                : [...category.specificCategories, { name: 'other' }],
            };
          })}
          initialSelectedCategories={[
            { generalCategory: place.generalCategory, specificCategories: [place.specificCategory] },
          ]}
          type={'add_place'}
          visible={showCategorySelectionModal}
          onClose={onPressCancelCategorySelectionModal}
          onDone={onPressDoneCategoriesModal}
        />
      )}

      <View style={styles.photos_section_wrapper}>
        <Label text={'Photo'} wrapperStyle={styles.photos_section_label_wrapper} />
        <Text style={styles.photos_section_description_text}>
          Upload representative photos of the place (building exterior, popular indoor areas, etc.)
        </Text>

        <ImageInputList
          imageUrls={place.imageUrls}
          maxNumberOfSelectableImages={3}
          onAddImages={onAddImages}
          onDeleteImage={onDeleteImage}
          onReplaceImage={onReplaceImage}
          onDragEndImageInput={onDragEndImageInput}
        />
        {/* <ImageInput
          imageUri={place.imageUrls[0]}
          onAddImages={onAddImages}
          onDeleteImage={onDeleteImage}
          onReplaceImage={onReplaceImage}
        /> */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    //
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    // paddingTop: 24, // ! delete if TwoButtons is not "position: 'absolute'"
    // paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height // ! delete if TwoButtons is not "position: 'absolute'"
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
    // marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  photos_section_label_wrapper: {
    marginHorizontal: 16,
  },
  photos_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },
});

// export default memo(PlaceMainInfo); // works but commenting out
export default PlaceMainInfo;
