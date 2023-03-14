import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { ImageInput, Label, Text } from '@atoms';
import { RestroomItem, TextField } from '@molecules';
import { RestroomModal } from '@templates';
import { useToggle } from '@hooks';
import { Gender, RestroomInput, RestroomType } from '@types';
import { fontColors, TEMP_RESTROOMS } from '@constants';

// todo: refactor onPressRestroomItem function and RestroomItem component props (red underlines)
// todo (after MVP): need to add checkmark or something to show that user has successfully filled in a certain information

interface PublicRestroomMainInfoProps {
  placeName: string;
  placeImageUrl: string;
  restrooms: RestroomInput[];
  showNameErrorMessage: boolean;
  showPlacePhotoErrorMessage: boolean;
  showRestroomsErrorMessage: boolean;
  onChangePlaceName: (text: string) => void;
  onBlurPlaceNameField: () => void;
  onAddImages: (imageUrls: string[]) => void;
  onDeleteImage: (selectedImageUrl: string) => void;
  onReplaceImage: (prevImageUrl: string, newImageUrl: string) => void;
  onAddPublicRestroom: (gender: Gender, restroomType: RestroomType) => void;
  onRemovePublicRestroom: (restroomIndex: number) => void;
  onEditPublicRestroom: (restroomIndex: number, restroom: RestroomInput) => void;
}

const PublicRestroomMainInfo = ({
  placeName,
  placeImageUrl,
  restrooms,
  showNameErrorMessage,
  showPlacePhotoErrorMessage,
  showRestroomsErrorMessage,
  onChangePlaceName,
  onBlurPlaceNameField,
  onAddImages,
  onDeleteImage,
  onReplaceImage,
  onAddPublicRestroom,
  onRemovePublicRestroom,
  onEditPublicRestroom,
}: PublicRestroomMainInfoProps) => {
  const [showRestroomModal, toggleRestroomModal] = useToggle();

  const [selectedRestroomIndex, setSelectedRestroomIndex] = useState(-1);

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
      const { imageUrls, roomCount, urinal, toilet } = restroom;
      const noImage = imageUrls.length === 0;
      const noRoomCount = roomCount === 0;
      const noUrinalInfo = isSharedRestroom
        ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
        : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
      const noToiletInfo = isSharedRestroom
        ? toilet.standardCount === 0 && toilet.accessibleCount === 0
        : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
      const noInfo = noImage && noRoomCount && noUrinalInfo && noToiletInfo;
      if (noInfo) {
        onRemovePublicRestroom(restroomIndex);
      } else {
        Alert.alert('Deselect', 'Are you sure you want to deselect this restroom?', [
          { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
          { text: 'Deselect', onPress: () => onRemovePublicRestroom(restroomIndex) },
        ]);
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
        labelText={'Restroom name'}
        placeholder={'Washington Square Park Public Restroom'}
        value={placeName}
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this restroom'}
        onChangeText={onChangePlaceName}
        onBlur={onBlurPlaceNameField}
        autoCapitalize={'words'}
      />

      <View style={styles.photos_section_wrapper}>
        <Label text={'Photo'} isRequiredField isRedText={showPlacePhotoErrorMessage} />
        {/* <Label text={'Photos'} wrapperStyle={styles.photos_section_label_wrapper} /> */}
        {showPlacePhotoErrorMessage && (
          <Text style={[styles.error_message, { marginHorizontal: 0 }]}>{'Please add a photo'}</Text>
        )}
        <Text style={styles.photos_section_description_text}>Upload a photo of the restroom exterior</Text>

        <ImageInput
          imageUrl={placeImageUrl}
          onAddImages={onAddImages}
          onDeleteImage={() => onDeleteImage(placeImageUrl)}
          onReplaceImage={onReplaceImage}
        />
      </View>

      <Label
        text={'Restroom features'}
        isRequiredField
        isRedText={showRestroomsErrorMessage}
        wrapperStyle={styles.restrooms_label_wrapper}
      />
      {showRestroomsErrorMessage && <Text style={styles.error_message}>Please add restrooms (temp text)</Text>}
      <View style={styles.restroom_items_wrapper}>
        {TEMP_RESTROOMS.map((tempRestroom) => {
          const { gender, type } = tempRestroom;
          const restroomIndex = restrooms.findIndex((restroom) => restroom.gender === gender && restroom.type === type);
          const restroom = restrooms[restroomIndex];
          return (
            <RestroomItem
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
              onPress={() => onPressRestroomItem(gender, type, restroomIndex)}
              onPressAddEditInfo={() => onPressAddEditRestroomInfo(restroomIndex)}
            />
          );
        })}
      </View>

      {showRestroomModal && (
        <RestroomModal
          restroomIndex={selectedRestroomIndex}
          initialRestroom={restrooms[selectedRestroomIndex]}
          isVisible={showRestroomModal}
          onClose={onPressCloseRestroomModal}
          onDone={onEditPublicRestroom}
        />
      )}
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

  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },

  photos_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  photos_section_description_text: {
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

// export default memo(PublicRestroomMainInfo); // works but commenting out
export default PublicRestroomMainInfo;
