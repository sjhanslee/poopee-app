import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Label, Text } from '@atoms';
import { TextField, ImageInputList } from '@molecules';
import { PlaceCategoriesModal } from '@templates';
import { CategoriesInput } from '@types';
import { useToggle } from '@hooks';
import { fontColors, TEMP_GENERAL_CATEGORIES } from '@constants';

// todo: refactor PlaceCategoriesModal component props
// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: work on onPressImage (change image or delete image)

interface PlaceMainInfoProps {
  placeName: string;
  placeGeneralCategory: string;
  placeSpecificCategory: string | null;
  placeImageUrls: string[];
  showNameErrorMessage: boolean;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any; // !
  onChangePlaceName: (text: string) => void;
  onBlurPlaceNameField: () => void;
  onUpdateCategories: (generalCategory: string, specificCategory: string | null) => void;
  onAddImages: (imageUrls: string[]) => void;
  onDeleteImage: (selectedImageUrl: string) => void;
  onReplaceImage: (prevImageUrl: string, newImageUrl: string) => void;
  onDragEndImageInput: (updatedImageUrls: string[]) => void;
}

const PlaceMainInfo = ({
  placeName,
  placeGeneralCategory,
  placeSpecificCategory,
  placeImageUrls,
  showNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage, // !
  onChangePlaceName,
  onBlurPlaceNameField,
  onUpdateCategories,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onDragEndImageInput,
}: PlaceMainInfoProps) => {
  const [showCategoriesModal, toggleCategoriesModal] = useToggle();

  // * PLACE CATEGORIES MODAL
  const onPressCancelCategoriesModal = () => {
    const emptyCategoryFields = !placeGeneralCategory && !placeSpecificCategory;
    if (emptyCategoryFields) {
      setShowCategoryErrorMessage(true); // ! delete
    }
    toggleCategoriesModal(); // * close PlaceCategoriesModal
  };

  const onPressDoneCategoriesModal = (selectedCategories: CategoriesInput[]) => {
    console.log('selectedCategories:', JSON.stringify(selectedCategories, null, 2));
    const generalCategory = selectedCategories[0].generalCategory;
    console.log('generalCategory:', generalCategory);
    const specificCategory = selectedCategories[0].specificCategories[0] || null; // ! could be undefined
    console.log('specificCategory:', specificCategory);
    const isDifferentCategory = placeGeneralCategory !== generalCategory || placeSpecificCategory !== specificCategory;
    if (isDifferentCategory) {
      onUpdateCategories(generalCategory, specificCategory);
    }
    toggleCategoriesModal(); // * close PlaceCategoriesModal
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <TextField
        labelText={'Place name'}
        placeholder={'New York Public Library - Bryant Park'}
        value={placeName}
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this place'}
        onChangeText={onChangePlaceName}
        onBlur={onBlurPlaceNameField}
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
              placeSpecificCategory || placeGeneralCategory || 'Select a category'
              // 'Select a category  Select a category Select a category select'
            }
            iconRight={'chevron_down'}
            buttonType={'text'}
            hideColorChange
            hitSlop={{ top: 10, right: 0, bottom: 10, left: 120 }}
            onPress={toggleCategoriesModal}
            buttonStyle={styles.select_category_button}
            textStyle={styles.selected_category_text}
          />
        </View>
        {showCategoryErrorMessage && (
          <Text style={styles.error_message}>{'Please select a category for this place'}</Text>
        )}
      </View>

      {showCategoriesModal && (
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
        <Label text={'Photo'} wrapperStyle={styles.photos_section_label_wrapper} />
        <Text style={styles.photos_section_description_text}>
          Upload representative photos of the place (building exterior, popular indoor areas, etc.)
        </Text>

        <ImageInputList
          imageUrls={placeImageUrls}
          maxNumberOfSelectableImages={3}
          onAddImages={onAddImages}
          onDeleteImage={onDeleteImage}
          onReplaceImage={onReplaceImage}
          onDragEndImageInput={onDragEndImageInput}
        />
        {/* <ImageInput
          imageUri={placeImageUrls[0]}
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
    // justifyContent: 'flex-end',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  selected_category_text: {
    flex: 1,
    textAlign: 'right',
    // borderColor: 'blue',
    // borderWidth: 1,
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
