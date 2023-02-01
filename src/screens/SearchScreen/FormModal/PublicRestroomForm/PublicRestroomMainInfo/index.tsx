import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { ImageInput, Label, Text } from '@atoms';
import { TextField } from '@molecules';
import RestroomItem from '../../PlaceForm/LocationsInfo/LocationModal/RestroomItem'; // todo: fix import route
import RestroomModal from '../../PlaceForm/LocationsInfo/LocationModal/RestroomModal'; // todo: fix import route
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
  console.log('PublicRestroomMainInfo restrooms:', JSON.stringify(restrooms, null, 2));

  // useEffect(() => {
  //   console.log('PublicRestroomMainInfo MOUNT');
  //   return () => console.log('PublicRestroomMainInfo UNMOUNT');
  // }, []);

  const toggleRestroomModalVisibility = () => {
    setShowRestroomModal((prevState) => !prevState);
  };

  const addImage = (imageFile: any) => {
    // console.log('PublicRestroomMainInfo addImage', JSON.stringify(imageFile, null, 2));
    setPlaceInfo((prevInfo) => ({ ...prevInfo, images: [imageFile] }));
  };

  const deleteImage = () => {
    // console.log('PublicRestroomMainInfo deleteImage', imageUri);
    setPlaceInfo((prevInfo) => ({ ...prevInfo, images: [] }));
  };

  const replaceImage = (prevImageUri: string, newImageFile: any) => {
    // console.log('💋PublicRestroomMainInfo replaceImage', newImageFile);
    setPlaceInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.images.findIndex((image) => image.uri === prevImageUri);
      updatedInfo.images[index] = newImageFile;
      // updatedInfo.images[index].uri = newImageFile.uri; // ! not sure if this is better -> kinda risky since we're assuming that 'name' and 'type' is the same for all image files
      return updatedInfo;
    });
  };

  const onBlurNameField = () => {
    setShowNameErrorMessage(!placeInfo.name);
  };

  const onAddImage = (imageFile: any) => {
    addImage(imageFile);
    showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };

  // * selecting restroom
  const addRestroom = (gender: string, restroomType: string) => {
    console.log('PublicRestroomMainInfo addRestroom:', gender, restroomType);
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const isPrivateRestroom = restroomType === 'private';
      const newRestroom = isPrivateRestroom
        ? {
            gender: gender,
            type: restroomType,
            images: [],
            roomCount: 0,
            // general: {},
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            // sink: { hasFaucet: false },
          }
        : {
            gender: gender,
            type: restroomType,
            images: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
      updatedFloors[0].locations[0].restrooms.push(newRestroom);
      return updatedFloors;
    });
  };

  // * deselecting restroom
  const removeRestroom = (restroomIndex: number) => {
    console.log('PublicRestroomMainInfo removeRestroom:');
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      updatedFloors[0].locations[0].restrooms.splice(restroomIndex, 1); // splice(start, deleteCount)
      return updatedFloors;
    });
  };

  const onPressRestroomItem = (gender: string, restroomType: string, restroomIndex: number) => {
    const isDeselecting = restroomIndex !== -1;
    console.log('PublicRestroomMainInfo onPressRestroomItem: isDeselecting', isDeselecting);
    // * deselecting restroom
    if (isDeselecting) {
      const restroom = restrooms[restroomIndex];
      console.log('PublicRestroomMainInfo onPressRestroomItem: restroom', JSON.stringify(restroom, null, 2));
      const isSharedRestroom = restroomType === 'shared';
      const { images, urinal, toilet } = restroom;
      const noImage = images.length === 0;
      const noUrinalInfo = isSharedRestroom
        ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
        : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
      const noToiletInfo = isSharedRestroom
        ? toilet.standardCount === 0 && toilet.accessibleCount === 0
        : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
      const noInfo = noImage && noUrinalInfo && noToiletInfo;
      console.log('PublicRestroomMainInfo onPressRestroomItem noInfo:', noInfo);
      noInfo
        ? removeRestroom(restroomIndex)
        : Alert.alert('Deselect', 'Are you sure you want to deselect this restroom?', [
            { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
            { text: 'Deselect', onPress: () => removeRestroom(restroomIndex) },
          ]);
    }
    // * selecting restroom
    else {
      addRestroom(gender, restroomType);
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
  const onPressSaveRestroomInfo = (restroomIndex: number, restroom: any) => {
    console.log('PublicRestroomMainInfo onPressSaveRestroomInfo: restroomIndex', restroomIndex);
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
          imageUri={placeInfo.images[0]?.uri || ''}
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
          console.log('🇺🇸 restroomIndex:', restroomIndex);
          console.log('🇺🇸 restroomInfo:', JSON.stringify(restroomInfo, null, 2));

          return (
            <RestroomItem
              key={`${gender}${type}`}
              gender={gender}
              type={type}
              isSelected={restrooms.some((restroom) => restroom.gender === gender && restroom.type === type)}
              imageCount={restroomInfo?.images.length}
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
          onSave={onPressSaveRestroomInfo}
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
