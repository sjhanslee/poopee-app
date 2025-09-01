import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Label, Text } from '@atoms';
import { BottomButton, ImageInputList, TextField } from '@molecules';
import { PlaceCategoriesModal } from '@templates';
import { CategoriesInput } from '@types';
import { useToggle, useTranslation } from '@hooks';
import { colors, fontColors, TEMP_GENERAL_CATEGORIES } from '@constants';
// import TempDefaultImage from '@images/rectangle_gray.png';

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

  // * PLACE CATEGORIES MODAL
  const onPressCancelCategoriesModal = () => {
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
          errorMessage={'Please enter a name for this place'}
          onChangeText={(text: string) => onChangePlaceName('name', text)}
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
              wrapperStyle={styles.category_label_text_wrapper}
            />
            <Button
              text={
                placeSpecificCategory
                  ? t(`place_specific_categories.${placeSpecificCategory}`)
                  : placeGeneralCategory
                  ? t(`place_general_categories.${placeGeneralCategory}`)
                  : t('place_info.select_a_category')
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
            wrapperStyle={styles.photos_section_label_wrapper}
          />
          {!placeImageUrls.length && <Text style={styles.error_message}>{t('place_info.photos_error_message')}</Text>}
          <Text style={styles.photos_section_description_text}>{t('place_info.photos_description')}</Text>

          <ImageInputList
            imageUrls={placeImageUrls}
            maxNumberOfSelectableImages={3}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput}
          />
        </View>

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
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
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
});

export default PlaceInfo;
