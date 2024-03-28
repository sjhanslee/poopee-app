import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label, Text } from '@atoms';
import { TextField, ImageInputList, FormRestroomItem } from '@molecules';
import { PlaceCategoriesModal, RestroomModal } from '@templates';
import { CategoriesInput, Gender, RestroomInput, RestroomType } from '@types';
import { useToggle, useTranslation } from '@hooks';
import { fontColors, TEMP_GENERAL_CATEGORIES, TEMP_RESTROOMS } from '@constants';

// todo: merge MainInfo with PlaceInfo after deciding where to put BottomButton (in form component or in each step)
// todo: refactor PlaceCategoriesModal component props
// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: work on onPressImage (change image or delete image)

interface MainInfoProps {
  isRestroomBuilding: boolean;
  placeName: string;
  placeGeneralCategory: string;
  placeSpecificCategory: string | null;
  placeImageUrls: string[];
  restrooms: RestroomInput[]; // * PUBLIC RESTROOM
  showNameErrorMessage: boolean;
  showCategoryErrorMessage: boolean; // * STANDARD PLACE
  setShowCategoryErrorMessage: any; // !
  showPlacePhotoErrorMessage: boolean; // * PUBLIC RESTROOM
  showRestroomsErrorMessage: boolean; // * PUBLIC RESTROOM
  onChangePlaceName: (text: string) => void;
  onBlurPlaceNameField: () => void;
  onUpdateCategories: (generalCategory: string, specificCategory: string | null) => void; // * STANDARD PLACE
  onAddImages: (imageUrls: string[]) => void;
  onDeleteImage: (selectedImageUrl: string) => void;
  onReplaceImage: (prevImageUrl: string, newImageUrl: string) => void;
  onDragEndImageInput: (updatedImageUrls: string[]) => void; // * STANDARD PLACE
  onAddPublicRestroom: (gender: Gender, restroomType: RestroomType) => void; // * PUBLIC RESTROOM
  onRemovePublicRestroom: (restroomIndex: number) => void; // * PUBLIC RESTROOM
  onEditPublicRestroom: (restroom: RestroomInput, restroomIndex: number) => void; // * PUBLIC RESTROOM
}

const MainInfo = ({
  isRestroomBuilding,
  placeName,
  placeGeneralCategory,
  placeSpecificCategory,
  placeImageUrls,
  restrooms,
  showNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage, // !
  showPlacePhotoErrorMessage,
  showRestroomsErrorMessage,
  onChangePlaceName,
  onBlurPlaceNameField,
  onUpdateCategories,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onDragEndImageInput,
  onAddPublicRestroom,
  onRemovePublicRestroom,
  onEditPublicRestroom,
}: MainInfoProps) => {
  const [showCategoriesModal, toggleCategoriesModal] = useToggle(); // * STANDARD PLACE
  const [showRestroomModal, toggleRestroomModal] = useToggle(); // * PUBLIC RESTROOM
  const { t } = useTranslation();

  const [selectedRestroomIndex, setSelectedRestroomIndex] = useState<number>(-1); // * PUBLIC RESTROOM

  // * STANDARD PLACE
  // * PLACE CATEGORIES MODAL
  const onPressCancelCategoriesModal = () => {
    const emptyCategoryFields = !placeGeneralCategory && !placeSpecificCategory;
    if (emptyCategoryFields) {
      setShowCategoryErrorMessage(true); // ! delete
    }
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

  // * PUBLIC RESTROOM
  // todo: refactor function
  const onPressRestroomItem = (gender: Gender, restroomType: RestroomType, restroomIndex: number) => {
    const isSelecting = restroomIndex === -1;
    if (isSelecting) {
      // * selecting restroom
      onAddPublicRestroom(gender, restroomType);
    } else {
      // * deselecting restroom
      const restroom = restrooms[restroomIndex];
      const isSharedRestroom = restroomType === 'shared';
      const { imageUrls, roomCount, urinal, toilet, sink } = restroom;
      const noImage = imageUrls.length === 0;
      const noRoomCount = roomCount === 0;
      const noUrinalInfo = isSharedRestroom
        ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
        : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
      const noToiletInfo = isSharedRestroom
        ? toilet.standardCount === 0 && toilet.accessibleCount === 0
        : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
      const noSinkInfo = isSharedRestroom ? sink.faucetCount === 0 : !sink.hasFaucet;
      const noAddedInfo = noImage && (isSharedRestroom || noRoomCount) && noUrinalInfo && noToiletInfo && noSinkInfo;
      if (noAddedInfo) {
        onRemovePublicRestroom(restroomIndex);
      } else {
        Alert.alert(
          t('restroom_item.restroom_item_deselect_alert_title'),
          t('restroom_item.restroom_item_deselect_alert_subtitle'),
          [
            { text: t('common.cancel'), style: 'cancel' },
            { text: t('restroom_item.deselect'), onPress: () => onRemovePublicRestroom(restroomIndex) },
          ],
        );
      }
    }
  };

  const onPressAddEditRestroomInfo = (restroomIndex: number) => {
    setSelectedRestroomIndex(restroomIndex); // * set selectedRestroomIndex
    toggleRestroomModal(); // * show restroom modal
  };

  const onPressCloseRestroomModal = () => {
    toggleRestroomModal(); // * hide restroom modal
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <TextField
        labelText={isRestroomBuilding ? t('main_info.restroom_name') : t('main_info.place_name')}
        // labelText={`${isRestroomBuilding ? 'Restroom' : 'Place'} name`}
        placeholder={
          isRestroomBuilding ? t('main_info.restroom_name_placeholder') : t('main_info.place_name_placeholder')
        }
        value={placeName}
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={
          isRestroomBuilding ? t('main_info.restroom_name_error_message') : t('main_info.place_name_error_message')
        }
        // errorMessage={`Please enter a name for this ${isRestroomBuilding ? 'restroom' : 'place'}`}
        onChangeText={onChangePlaceName}
        onBlur={onBlurPlaceNameField}
        autoCapitalize={'words'}
        autoFocus={placeName.length === 0}
      />

      {!isRestroomBuilding && (
        <>
          <View style={styles.category_selection_and_error_message_wrapper}>
            <View style={styles.category_selection_wrapper}>
              <Label
                text={t('main_info.category')}
                isRequiredField
                isRedText={showCategoryErrorMessage}
                wrapperStyle={styles.category_label_text_wrapper}
              />
              <Button
                text={
                  placeSpecificCategory
                    ? t(`place_specific_categories.${placeSpecificCategory}`)
                    : placeGeneralCategory
                    ? t(`place_general_categories.${placeGeneralCategory}`)
                    : t('main_info.select_a_category')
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
              <Text style={styles.error_message}>{t('main_info.category_error_message')}</Text>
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
        </>
      )}

      <View style={styles[`${isRestroomBuilding ? 'public_restroom' : 'standard_place'}_photos_section_wrapper`]}>
        <Label
          text={isRestroomBuilding ? t('main_info.restroom_photo') : t('main_info.place_photos')}
          // text={isRestroomBuilding ? 'Photo' : 'Photos'}
          // isRequiredField={isRestroomBuilding} // todo: uncomment code if we decide to make more fields required.
          isRedText={isRestroomBuilding && showPlacePhotoErrorMessage} // ! not sure if 'isRestroomBuilding &&' is necessary
          wrapperStyle={!isRestroomBuilding && styles.standard_place_photos_section_label_wrapper}
        />
        {isRestroomBuilding && showPlacePhotoErrorMessage && (
          <Text style={[styles.error_message, { marginHorizontal: 0 }]}>{t('main_info.photo_error_message')}</Text>
        )}
        <Text
          style={styles[`${isRestroomBuilding ? 'public_restroom' : 'standard_place'}_photos_section_description_text`]}
        >
          {isRestroomBuilding ? t('main_info.restroom_photo_description') : t('main_info.place_photos_description')}
        </Text>
        {/* {isRestroomBuilding ? (
          <Text style={styles.public_restroom_photos_section_description_text}>
            Upload a photo of the restroom exterior
          </Text>
        ) : (
          <Text style={styles.standard_place_photos_section_description_text}>
            Upload representative photos of the place (building exterior, popular indoor areas, etc.)
          </Text>
        )} */}

        {isRestroomBuilding ? (
          <ImageInput
            imageUrl={placeImageUrls[0]}
            onAddImages={onAddImages}
            onDeleteImage={() => onDeleteImage(placeImageUrls[0])}
            onReplaceImage={onReplaceImage}
          />
        ) : (
          <ImageInputList
            imageUrls={placeImageUrls}
            maxNumberOfSelectableImages={3}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput}
          />
        )}
        {/* <ImageInput // * backup for standard place
          imageUri={placeImageUrls[0]}
          onAddImages={onAddImages}
          onDeleteImage={onDeleteImage}
          onReplaceImage={onReplaceImage}
        /> */}
      </View>

      {isRestroomBuilding && (
        <>
          <Label
            text={t('main_info.restroom_features')}
            // isRequiredField // todo: uncomment code if we decide to make more fields required.
            isRedText={showRestroomsErrorMessage}
            wrapperStyle={styles.restrooms_label_wrapper}
          />
          {showRestroomsErrorMessage && (
            <Text style={styles.error_message}>{t('main_info.restroom_features_error_message')}</Text>
          )}
          <View style={styles.restroom_items_wrapper}>
            {TEMP_RESTROOMS.map((tempRestroom) => {
              const { gender, type } = tempRestroom;
              const restroomIndex = restrooms.findIndex(
                (restroom) => restroom.gender === gender && restroom.type === type,
              );
              const restroom = restrooms[restroomIndex];
              return (
                <FormRestroomItem
                  key={`${gender}${type}`}
                  gender={gender}
                  type={type}
                  isSelected={restrooms.some((room) => room.gender === gender && room.type === type)}
                  imageCount={restroom?.imageUrls.length}
                  roomCount={restroom?.roomCount}
                  // * urinal
                  urinalStandardCount={restroom?.urinal.standardCount}
                  hasUrinalStandard={restroom?.urinal.standardCount > 0 || restroom?.urinal.hasStandardUrinal}
                  hasUrinalTrough={restroom?.urinal.hasTroughUrinal}
                  // * toilet
                  toiletStandardCount={restroom?.toilet.standardCount}
                  hasToiletStandard={restroom?.toilet.standardCount > 0 || restroom?.toilet.hasStandardToilet}
                  toiletAccessibleCount={restroom?.toilet.accessibleCount}
                  hasToiletAccessible={restroom?.toilet.accessibleCount > 0 || restroom?.toilet.hasAccessibleToilet}
                  // toiletSquatCount={restroom?.toilet.squatCount}
                  // hasToiletSquat={restroom?.toilet.squatCount > 0 || restroom?.toilet.hasSquatToilet}
                  // * sink
                  sinkFaucetCount={restroom?.sink.faucetCount}
                  hasSinkFaucet={restroom?.sink.faucetCount > 0 || restroom?.sink.hasFaucet}
                  onPress={() => onPressRestroomItem(gender, type, restroomIndex)}
                  onPressAddEditInfo={() => onPressAddEditRestroomInfo(restroomIndex)}
                />
              );
            })}
          </View>

          {showRestroomModal && (
            <RestroomModal
              initialRestroom={restrooms[selectedRestroomIndex]}
              restroomIndex={selectedRestroomIndex}
              isVisible={showRestroomModal}
              onClose={onPressCloseRestroomModal}
              onDone={onEditPublicRestroom}
            />
          )}
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // * both
  vertical_scrollable_wrapper: {
    //
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },

  // * STANDARD PLACE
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
  standard_place_photos_section_wrapper: {
    // marginHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  standard_place_photos_section_label_wrapper: {
    marginHorizontal: 16,
  },
  standard_place_photos_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },

  // * PUBLIC RESTROOM
  public_restroom_photos_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  public_restroom_photos_section_description_text: {
    marginTop: 8,
    marginBottom: 12,
  },
  restrooms_label_wrapper: {
    marginHorizontal: 16,
  },
  restroom_items_wrapper: {
    marginTop: 12,
  },
});

export default MainInfo;
