import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { ImageInput, Label, Text } from '@atoms';
import { RestroomItem, TextField } from '@molecules';
import { RestroomModal } from '@templates';
import { BOTTOM_INSET, fontColors, TEMP_RESTROOMS } from '@constants';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: find a way to take multiple photos
// todo: find a way to add multiple photos from library with react-native-image-picker
// todo: work on onPressImage (change image or delete image)

interface PublicRestroomMainInfoProps {
  placeInfo: any;
  setPlaceInfo: (prevInfo: any) => void;
  floors: any;
  setFloors: any;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showPlacePhotoErrorMessage: boolean;
  setShowPlacePhotoErrorMessage: any;
  showRestroomsErrorMessage: boolean;
  setShowRestroomsErrorMessage: any;
}

const PublicRestroomMainInfo = ({
  placeInfo,
  setPlaceInfo,
  floors,
  setFloors,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showPlacePhotoErrorMessage,
  setShowPlacePhotoErrorMessage,
  showRestroomsErrorMessage,
  setShowRestroomsErrorMessage,
}: PublicRestroomMainInfoProps) => {
  const [selectedRestroomIndex, setSelectedRestroomIndex] = useState(-1);
  const [showRestroomModal, setShowRestroomModal] = useState(false);

  const restrooms = floors[0].locations[0].restrooms;

  const toggleRestroomModalVisibility = () => {
    setShowRestroomModal((prevState) => !prevState);
  };

  const addImage = (imageUrl: string) => {
    setPlaceInfo((prevInfo) => ({ ...prevInfo, imageUrls: [imageUrl] }));
  };

  const onAddImage = (imageUrl: string) => {
    addImage(imageUrl);
    showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };

  const deleteImage = () => {
    setPlaceInfo((prevInfo) => ({ ...prevInfo, imageUrls: [] }));
  };

  const replaceImage = (prevImageUrl: string, newImageUrl: string) => {
    setPlaceInfo((prevInfo) => {
      return { ...prevInfo, imageUrls: [newImageUrl] };
    });
  };

  const onBlurNameField = () => {
    setShowNameErrorMessage(!placeInfo.name);
  };

  // * selecting restroom
  const addRestroom = (gender: string, restroomType: string) => {
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const isPrivateRestroom = restroomType === 'private';
      const newRestroom = isPrivateRestroom
        ? {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            roomCount: 0,
            // general: {},
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            // sink: { hasFaucet: false },
          }
        : {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
      updatedFloors[0].locations[0].restrooms.push(newRestroom);
      return updatedFloors;
    });
  };

  const onAddRestroom = (gender: string, restroomType: string) => {
    if (showRestroomsErrorMessage) {
      setShowRestroomsErrorMessage(false);
    }
    addRestroom(gender, restroomType);
  };

  // * deselecting restroom
  const removeRestroom = (restroomIndex: number) => {
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      updatedFloors[0].locations[0].restrooms.splice(restroomIndex, 1); // splice(start, deleteCount)
      return updatedFloors;
    });
  };

  const onRemoveRestroom = (restroomIndex: number) => {
    removeRestroom(restroomIndex); // * remove restroom
    if (restrooms.length === 0) setShowRestroomsErrorMessage(true); // * if there are no restrooms, show error message
  };

  const onPressRestroomItem = (gender: string, restroomType: string, restroomIndex: number) => {
    const isDeselecting = restroomIndex !== -1;
    // * deselecting restroom
    if (isDeselecting) {
      const restroom = restrooms[restroomIndex];
      const isSharedRestroom = restroomType === 'shared';
      const { imageUrls, urinal, toilet } = restroom;
      const noImage = imageUrls.length === 0;
      const noUrinalInfo = isSharedRestroom
        ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
        : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
      const noToiletInfo = isSharedRestroom
        ? toilet.standardCount === 0 && toilet.accessibleCount === 0
        : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
      const noInfo = noImage && noUrinalInfo && noToiletInfo;
      if (noInfo) {
        onRemoveRestroom(restroomIndex);
      } else {
        Alert.alert('Deselect', 'Are you sure you want to deselect this restroom?', [
          { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
          { text: 'Deselect', onPress: () => onRemoveRestroom(restroomIndex) },
        ]);
      }
    }
    // * selecting restroom
    else {
      onAddRestroom(gender, restroomType);
    }
  };

  const onPressAddEditRestroomInfo = (restroomIndex: number) => {
    setSelectedRestroomIndex(restroomIndex); // * set selectedRestroomIndex
    toggleRestroomModalVisibility(); // * show restroom modal
  };

  const onPressCloseRestroomModal = () => {
    toggleRestroomModalVisibility(); // * hide restroom modal
  };

  // * save info added in restroom modal
  const onPressDoneRestroomModal = (restroomIndex: number, restroom: any) => {
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      updatedFloors[0].locations[0].restrooms[restroomIndex] = {
        ...updatedFloors[0].locations[0].restrooms[restroomIndex],
        ...restroom,
      };
      return updatedFloors;
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <TextField
        labelText={'Restroom name'}
        placeholder={'Washington Square Park Public Restroom'}
        value={placeInfo.name} // todo: autocapitalize first letter of each word
        isRequiredField
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this restroom'}
        onChangeText={(text: string) => setPlaceInfo((prevInfo) => ({ ...prevInfo, name: text }))}
        onBlur={onBlurNameField}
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
          imageUrl={placeInfo.imageUrls[0]}
          onAddImages={onAddImage}
          // onAddImage={addImage}
          onDeleteImage={deleteImage}
          onReplaceImage={replaceImage}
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
          const restroomInfo = restrooms[restroomIndex];
          return (
            <RestroomItem
              key={`${gender}${type}`}
              gender={gender}
              type={type}
              isSelected={restrooms.some((restroom) => restroom.gender === gender && restroom.type === type)}
              imageCount={restroomInfo?.imageUrls.length}
              roomCount={restroomInfo?.roomCount}
              // * urinal
              urinalStandardCount={restroomInfo?.urinal.standardCount}
              hasUrinalStandard={restroomInfo?.urinal.standardCount > 0 || restroomInfo?.urinal.hasStandardUrinal}
              hasUrinalTrough={restroomInfo?.urinal.hasTroughUrinal}
              // * toilet
              toiletStandardCount={restroomInfo?.toilet.standardCount}
              hasToiletStandard={restroomInfo?.toilet.standardCount > 0 || restroomInfo?.toilet.hasStandardToilet}
              toiletAccessibleCount={restroomInfo?.toilet.accessibleCount}
              hasToiletAccessible={restroomInfo?.toilet.accessibleCount > 0 || restroomInfo?.toilet.hasAccessibleToilet}
              // toiletSquatCount={restroomInfo?.toilet.squatCount}
              // hasToiletSquat={restroomInfo?.toilet.squatCount > 0 || restroomInfo?.toilet.hasSquatToilet}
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
          onDone={onPressDoneRestroomModal}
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
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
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
