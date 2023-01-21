import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, ImageInputList, Label, RequiredTextField, Text } from '@components';
// import CategorySelectionModal from './CategorySelectionModal';
import { BOTTOM_INSET, fontColors } from '@constants';
import RestroomItem from '../../PlaceForm/LocationsInfo/LocationModal/LocationInfo/RestroomItem'; // todo: update import route
import RestroomModal from './RestroomModal';

// todo: need to add checkmark or something to show that user has successfully filled in a certain information
// todo: find a way to take multiple photos
// todo: find a way to add multiple photos from library with react-native-image-picker
// todo: work on onPressImage (change image or delete image)

const TEMP_RESTROOMS = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

interface PublicRestroomMainInfoProps {
  placeInfo: any;
  updatePlaceInfo: (name: string, value: any) => void;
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
  updatePlaceInfo,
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
  const [restroomToAdd, setRestroomToAdd] = useState('');
  const [showRestroomModal, setShowRestroomModal] = useState(false);

  // console.log('placeInfo.images:', JSON.stringify(placeInfo.images, null, 2));

  useEffect(() => {
    console.log('PublicRestroomMainInfo MOUNT');
    return () => console.log('PublicRestroomMainInfo UNMOUNT');
  }, []);

  const toggleRestroomModalVisibility = () => {
    setShowRestroomModal((prevState) => !prevState);
  };

  const addImage = (imageFile: any) => {
    // console.log('PublicRestroomMainInfo addImage', JSON.stringify(imageFile, null, 2));
    setPlaceInfo((prevInfo) => {
      return { ...prevInfo, images: [imageFile] };
    });
  };

  const deleteImage = () => {
    // console.log('PublicRestroomMainInfo deleteImage', imageUri);
    setPlaceInfo((prevInfo) => {
      return { ...prevInfo, images: [] };
    });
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

  // ! faced shallow copy problem (floors state kept updating when its copy got updated) so restroomInfo code is long
  const getSelectedRestroomInfo = () => {
    const index = floors[0].locations[0].restrooms.findIndex(
      (restroom) => `${restroom.gender}_${restroom.type}` === restroomToAdd,
    );
    // const restroomInfo = floors[0].locations[0].restrooms[index];
    const restroom = floors[0].locations[0].restrooms[index];
    const isSharedRestroom = restroomToAdd.split('_')[1] === 'shared';
    const restroomInfo = isSharedRestroom
      ? {
          isPresent: true,
          images: [...restroom.images],
          // general: {},
          urinal: { ...restroom.urinal },
          toilet: { ...restroom.toilet },
          // sink: { ...restroom.sink },
        }
      : {
          isPresent: true,
          roomCount: restroom.roomCount,
          images: [...restroom.images],
          // general: {},
          urinal: { ...restroom.urinal },
          toilet: { ...restroom.toilet },
          // sink: { ...restroom.sink },
        };
    console.log(
      '👿 PublicRestroomMainInfo getSelectedRestroomInfo restroomInfo:',
      JSON.stringify(restroomInfo, null, 2),
    );
    return restroomInfo;
  };

  const onBlurNameField = () => {
    if (!placeInfo.name) {
      setShowNameErrorMessage(true);
    } else {
      setShowNameErrorMessage(false);
    }
  };

  const onAddImage = (imageFile: any) => {
    addImage(imageFile);
    showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };

  const onPressRestroomItem = (gender: string, restroomType: string) => {
    const isDeselecting = floors[0].locations[0].restrooms.some(
      (restroom) => restroom.gender === gender && restroom.type === restroomType,
    );
    // console.log('👆 PublicRestroomMainInfo onPressRestroomItem: isDeselecting?', isDeselecting);
    // * deselecting restroom
    if (isDeselecting) {
      // todo: toggle state showing OverlayModal ('are you sure? you'll lose info you added') -> only if they added extra info!!!
      Alert.alert('Are you sure??'); // ! temp
      setFloors((prevFloors) => {
        const updatedFloors = [...prevFloors];
        const updatedRestrooms = updatedFloors[0].locations[0].restrooms.filter(
          (restroom) => !(restroom.gender === gender && restroom.type === restroomType),
        );
        updatedFloors[0].locations[0].restrooms = updatedRestrooms;
        return updatedFloors;
      });
    }
    // * selecting restroom
    else {
      setFloors((prevFloors) => {
        const updatedFloors = [...prevFloors];
        // * for private restroom
        if (restroomType === 'private') {
          updatedFloors[0].locations[0].restrooms.push({
            gender: gender,
            type: restroomType,
            roomCount: 0,
            images: [],
            // general: {},
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            // sink: { hasFaucet: false },
          });
        }
        // * for shared restroom
        else {
          updatedFloors[0].locations[0].restrooms.push({
            gender: gender,
            type: restroomType,
            images: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          });
        }
        return updatedFloors;
      });
    }

    // * hide error
    if (showRestroomsErrorMessage) {
      setShowRestroomsErrorMessage(false);
    }
  };

  const onPressAddRestroomInfo = (gender: string, restroomType: string) => {
    setRestroomToAdd(`${gender}_${restroomType}`);
    toggleRestroomModalVisibility();
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <RequiredTextField
        labelText={'Restroom name'}
        placeholder={'Washington Square Park Public Restroom'}
        value={placeInfo.name} // todo: autocapitalize first letter of each word
        showErrorMessage={showNameErrorMessage}
        errorMessage={'Please enter a name for this restroom'}
        onChangeText={(text: string) => updatePlaceInfo('name', text)}
        onBlur={onBlurNameField}
        autoCapitalize={'words'}
        // labelType={}
        // name={'name'}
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
        {TEMP_RESTROOMS.map((restroom) => {
          const { gender, type } = restroom;
          const restrooms = floors[0].locations[0].restrooms;
          const restroomIndex = floors[0].locations[0].restrooms.findIndex(
            (restroom) => restroom.gender === gender && restroom.type === type,
          );
          const restroomInfo = restrooms[restroomIndex];
          console.log('🇺🇸restroomInfo:', JSON.stringify(restroomInfo, null, 2));

          return (
            <RestroomItem
              key={`${gender}${type}`}
              gender={gender}
              type={type}
              isSelected={floors[0].locations[0].restrooms.some(
                (restroom) => restroom.gender === gender && restroom.type === type,
              )}
              imageCount={restroomInfo?.images.length}
              roomCount={restroomInfo?.roomCount}
              // * urinal
              standardUrinalCount={restroomInfo?.urinal.standardCount}
              hasAddedStandardUrinal={restroomInfo?.urinal.standardCount > 0 || restroomInfo?.urinal.hasStandardUrinal}
              hasAddedTroughUrinal={restroomInfo?.urinal.hasTroughUrinal}
              // * toilet
              standardToiletCount={restroomInfo?.toilet.standardCount}
              hasAddedStandardToilet={restroomInfo?.toilet.standardCount > 0 || restroomInfo?.toilet.hasStandardToilet}
              accessibleToiletCount={restroomInfo?.toilet.accessibleCount}
              hasAddedAccessibleToilet={
                restroomInfo?.toilet.accessibleCount > 0 || restroomInfo?.toilet.hasAccessibleToilet
              }
              // squatToiletCount={restroomInfo?.toilet.squatCount}
              // hasAddedSquatToilet={restroomInfo?.toilet.squatCount > 0 || restroomInfo?.toilet.hasSquatToilet}
              onPressRestroomItem={() => onPressRestroomItem(gender, type)}
              onPressAddRestroomInfo={() => onPressAddRestroomInfo(gender, type)}
            />
          );
        })}
      </View>

      {showRestroomModal && (
        <RestroomModal
          restroomInfo={getSelectedRestroomInfo()}
          setFloors={setFloors}
          genderAndType={restroomToAdd}
          isVisible={showRestroomModal}
          onClose={toggleRestroomModalVisibility}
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
