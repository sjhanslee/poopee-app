import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button, FullscreenModal, Text } from '@components';
import LocationInfo from './LocationInfo';
import SharedRestroomInfo from './SharedRestroomInfo';
import PrivateRestroomInfo from './PrivateRestroomInfo';
import { BOTTOM_INSET, colors, defaultStyles, fontColors } from '@constants';

// todo: should use same state format (restroomsInfo (object) & floor -> location -> restrooms? (array))
// todo: fix bug when changing floor name of location editted, not created
// todo: refactor onPressDone (too long)

const TEMP_RESTROOMS = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

type LocationModalProps = {
  selectedLocationInfo: any;
  setSelectedLocationInfo: any;
  setFloors: any;
  isSingleFloor: boolean;
  isVisible: boolean;
  onClose: () => void;
};

const LocationModal = ({
  selectedLocationInfo,
  setSelectedLocationInfo,
  setFloors,
  isSingleFloor,
  isVisible,
  onClose,
}: LocationModalProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0 | 1

  const [locationInfo, setLocationInfo] = useState({
    id: '', // ! unnecessary? can just use selectedLocationInfo.id
    floorCode: '',
    floorOrder: 0,
    description: '',
    imageFile: { uri: '', type: '', name: '' },
  });
  console.log('🔥 LocationModal locationInfo:', JSON.stringify(locationInfo, null, 2));
  const [restroomsInfo, setRestroomsInfo] = useState({
    male_shared: {
      isPresent: false,
      images: [],
      // general: {},
      urinal: { standardCount: 0, hasTroughUrinal: false },
      toilet: { standardCount: 0, accessibleCount: 0 },
      // sink: { faucetCount: 0 },
    },
    male_private: {
      isPresent: false,
      images: [],
      roomCount: 0,
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
    female_shared: {
      isPresent: false,
      images: [],
      urinal: { standardCount: 0, hasTroughUrinal: false },
      toilet: { standardCount: 0, accessibleCount: 0 },
    },
    female_private: {
      isPresent: false,
      images: [],
      roomCount: 0,
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
    unisex_shared: {
      isPresent: false,
      images: [],
      urinal: { standardCount: 0, hasTroughUrinal: false },
      toilet: { standardCount: 0, accessibleCount: 0 },
    },
    unisex_private: {
      isPresent: false,
      images: [],
      roomCount: 0,
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
  });
  // console.log('🇺🇸 LocationModal restroomsInfo:', JSON.stringify(restroomsInfo, null, 2));

  const [restroomToAdd, setRestroomToAdd] = useState('');

  const [showLocationPhotoErrorMessage, setShowLocationPhotoErrorMessage] = useState(false);
  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState(false);
  const [showLocationDescriptionErrorMessage, setShowLocationDescriptionErrorMessage] = useState(false);
  const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);

  const scrollRef = useRef(null);

  const hasNotAddedRestroomInfo = !TEMP_RESTROOMS.some((restroom) => {
    const { gender, type } = restroom;
    return restroomsInfo[`${gender}_${type}`].isPresent;
  });

  // * componentDidMount
  useEffect(() => {
    if (Object.keys(selectedLocationInfo).length === 0) {
      if (isSingleFloor) setLocationInfo((prevInfo) => ({ ...prevInfo, floorCode: 'single_floor', floorOrder: 1 }));
      return;
    }
    const currentLocationImageFile = selectedLocationInfo.images.length > 0 ? selectedLocationInfo.images[0] : '';
    // console.log('🤔 LocationModal CDM currentLocationImageFile:', currentLocationImageFile);
    setLocationInfo((prevInfo) => {
      return {
        id: selectedLocationInfo.id,
        floorCode: selectedLocationInfo.floorCode,
        floorOrder: selectedLocationInfo.floorOrder,
        description: selectedLocationInfo.description,
        imageFile: currentLocationImageFile || prevInfo.imageFile, // !
      };
    });
    setRestroomsInfo((prevInfo) => {
      const currentRestroomsInfo = {};
      selectedLocationInfo.restrooms.forEach((restroom) => {
        const { gender, type, roomCount, images, general, urinal, toilet, sink } = restroom;
        // * for private restroom
        if (type === 'private') {
          currentRestroomsInfo[`${gender}_${type}`] = { isPresent: true, roomCount, images, urinal, toilet };
        }
        // * for shared restroom
        else {
          currentRestroomsInfo[`${gender}_${type}`] = { isPresent: true, images, urinal, toilet };
        }
      });
      // console.log('⭐️⭐️⭐️currentRestroomsInfo:', JSON.stringify(currentRestroomsInfo, null, 2));
      return { ...prevInfo, ...currentRestroomsInfo };
    });
  }, []);

  // * scroll to top when switching between LocationInfo and RestroomInfo screens
  useEffect(() => {
    scrollRef?.current?.scrollTo({
      y: 0,
      animated: false,
    });
  }, [currentStepIndex]);

  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return (
          !locationInfo.imageFile.uri || !locationInfo.floorCode || !locationInfo.description || hasNotAddedRestroomInfo
        );
      case 1:
        return false; // todo
      default: // do nothing
        break;
    }
  };

  const goToNextStep = () => {
    setCurrentStepIndex((prevStep) => prevStep + 1);
  };

  const goToPreviousStep = () => {
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const onPressClose = () => {
    setSelectedLocationInfo({});
    onClose();
  };

  // todo: refactor (too long)
  const onPressDone = () => {
    // * if currently on SharedRestroomInfo/PrivateRestroomInfo, go back to LocationInfo
    if (currentStepIndex === 1) {
      goToPreviousStep();
      return;
    }

    // * changing restroomsInfo object format into restrooms array format
    const updatedRestrooms = [];
    TEMP_RESTROOMS.forEach((restroom) => {
      const { gender, type } = restroom;
      const currentRestroom = restroomsInfo[`${gender}_${type}`];
      const isPresent = currentRestroom.isPresent;
      if (isPresent) {
        const isPrivateRestroom = type === 'private';
        // console.log('✅isPrivateRestroom:', isPrivateRestroom);
        // * for private restroom
        if (isPrivateRestroom) {
          updatedRestrooms.push({
            gender: gender,
            type: type,
            images: currentRestroom.images,
            roomCount: currentRestroom.roomCount,
            // general: currentRestroom.general, // todo
            urinal: currentRestroom.urinal,
            toilet: currentRestroom.toilet,
            // sink: currentRestroom.sink,
          });
        }
        // * for shared restroom
        else {
          updatedRestrooms.push({
            gender: gender,
            type: type,
            images: currentRestroom.images,
            // general: currentRestroom.general, // todo
            urinal: currentRestroom.urinal,
            toilet: currentRestroom.toilet,
            // sink: currentRestroom.sink,
          });
        }
      }
    });
    // console.log('🚽 onPressDone updatedRestrooms:', JSON.stringify(updatedRestrooms, null, 2));

    // * UPDATE FLOORS STATE
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      // * checking if location is previously added location
      // ! might need better variable name -> sth that tells us that it's the floor index of location if it's a previously added location
      const floorIndexOfLocation = prevFloors.findIndex((floor) => {
        return floor.locations.some((location) => {
          return location.id === locationInfo.id;
        });
      });

      // * ADDING NEW LOCATION
      if (floorIndexOfLocation === -1) {
        const floorBlahIndex = prevFloors.findIndex((floor) => floor.floorCode === locationInfo.floorCode);
        // * ADDING NEW FLOOR -> add new floor object with new location object to end of floors array
        if (floorBlahIndex === -1) {
          console.log('1️⃣-1️⃣ onPressDone NEW LOCATION & NEW FLOOR');
          updatedFloors.push({
            floorCode: locationInfo.floorCode,
            // order: 11111, // todo
            order: locationInfo.floorOrder, // todo
            locations: [
              {
                id: Math.random().toString(), // todo -> get rid of Math.random()
                description: locationInfo.description,
                images: [locationInfo.imageFile],
                restrooms: updatedRestrooms,
              },
            ],
          });
          updatedFloors.sort((a, b) => a.order - b.order);
          return updatedFloors;
        }
        // * ADDING LOCATION TO PREVIOUSLY ADDED FLOOR -> add new location object to end of locations array
        else {
          console.log('1️⃣-2️⃣ onPressDone NEW LOCATION & PREVIOUSLY ADDED FLOOR');
          // const updatedFloors = [...prevFloors];
          updatedFloors[floorBlahIndex].locations.push({
            id: Math.random().toString(), // todo -> get rid of Math.random()
            description: locationInfo.description,
            images: [locationInfo.imageFile],
            restrooms: updatedRestrooms,
          });
          return updatedFloors;
        }
      }

      // * EDITING PREVIOUSLY ADDED LOCATION
      else {
        // * checking if user changed the floor of the location
        const isSameFloor = prevFloors[floorIndexOfLocation].floorCode === locationInfo.floorCode;
        // * checking if floor only has one location
        const isOnlyLocationInFloor = updatedFloors[floorIndexOfLocation].locations.length === 1;
        // * SAME FLOOR -> change only the selected location object within the floors array
        if (isSameFloor) {
          console.log('2️⃣-1️⃣ onPressDone PREVIOUSLY ADDED LOCATION & SAME FLOOR');
          const locationIndex = prevFloors[floorIndexOfLocation].locations.findIndex(
            (location) => location.id === locationInfo.id,
          );
          updatedFloors[floorIndexOfLocation].locations[locationIndex] = {
            id: locationInfo.id, // ! unchanged
            description: locationInfo.description,
            images: [locationInfo.imageFile],
            restrooms: updatedRestrooms,
          };
          return updatedFloors;
        }
        // * DIFFERENT FLOOR
        else {
          const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === locationInfo.floorCode);
          // console.log('🎉floorIndex:', floorIndex);
          // * NEW FLOOR -> remove location object from former floor & add new floor & add location object to the new floor
          if (floorIndex === -1) {
            // * is the only location on the floor
            if (isOnlyLocationInFloor) {
              console.log(
                '2️⃣-2️⃣ onPressDone PREVIOUSLY ADDED LOCATION & DIFFERENT FLOOR -> NEW FLOOR -> only location of floor',
              );
              // * change the floor object (floorCode & order)
              updatedFloors[floorIndexOfLocation].floorCode = locationInfo.floorCode;
              updatedFloors[floorIndexOfLocation].order = locationInfo.floorOrder;
              updatedFloors.sort((a, b) => a.order - b.order);
              return updatedFloors;
            }
            // * is one of many locations on the floor
            else {
              console.log(
                '2️⃣-3️⃣ onPressDone PREVIOUSLY ADDED LOCATION & DIFFERENT FLOOR -> NEW FLOOR -> one of many locations of floor',
              );
              // * remove location object from former floor
              updatedFloors[floorIndexOfLocation].locations = prevFloors[floorIndexOfLocation].locations.filter(
                (location) => location.id !== locationInfo.id,
              );
              // * add new floor & add location object to the floor
              updatedFloors.push({
                floorCode: locationInfo.floorCode,
                order: locationInfo.floorOrder, // todo
                // order: 22222, // todo
                locations: [
                  {
                    id: locationInfo.id,
                    description: locationInfo.description,
                    images: [locationInfo.imageFile],
                    restrooms: updatedRestrooms,
                  },
                ],
              });
              updatedFloors.sort((a, b) => a.order - b.order);
              return updatedFloors;
            }
          }
          // * PREVIOUSLY ADDED FLOOR -> remove location object from former floor & add location object to a different floor
          else {
            // * is the only location on the floor
            if (isOnlyLocationInFloor) {
              console.log(
                '2️⃣-4️⃣ onPressDone PREVIOUSLY ADDED LOCATION & DIFFERENT FLOOR -> PREVIOUSLY ADDED FLOOR -> only location of floor',
              );
              // * add location object to the different floor
              updatedFloors[floorIndex].locations.push({
                id: locationInfo.id,
                description: locationInfo.description,
                images: [locationInfo.imageFile],
                restrooms: updatedRestrooms,
              });
              // * delete obsolete floor object
              updatedFloors.splice(floorIndexOfLocation, 1);
              updatedFloors.sort((a, b) => a.order - b.order);
              return updatedFloors;
            }
            // * is one of many locations on the floor
            else {
              console.log(
                '2️⃣-5️⃣ onPressDone PREVIOUSLY ADDED LOCATION & DIFFERENT FLOOR -> PREVIOUSLY ADDED FLOOR -> one of many locations of floor',
              );
              // * remove location object from former floor
              updatedFloors[floorIndexOfLocation].locations = prevFloors[floorIndexOfLocation].locations.filter(
                (location) => location.id !== locationInfo.id,
              );
              // * add location object to the different floor
              updatedFloors[floorIndex].locations.push({
                id: locationInfo.id,
                description: locationInfo.description,
                images: [locationInfo.imageFile],
                restrooms: updatedRestrooms,
              });
              updatedFloors.sort((a, b) => a.order - b.order);
              return updatedFloors;
            }
          }
        }
      }
    });

    if (Object.keys(selectedLocationInfo).length > 0) {
      setSelectedLocationInfo({});
    }
    onClose();
  };

  // * if disabled button is pressed
  const onPressDoneDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        !locationInfo.imageFile.uri && setShowLocationPhotoErrorMessage(true);
        !locationInfo.floorCode && setShowFloorCodeErrorMessage(true);
        !locationInfo.description && setShowLocationDescriptionErrorMessage(true);
        hasNotAddedRestroomInfo && setShowRestroomsErrorMessage(true);
        return;
      case 1: // todo
        return;
      default: // do nothing
        return;
    }
  };

  // * shared restroom
  const onUpdateFixtureCount = (
    fixtureName: 'urinal' | 'toilet',
    fixtureType: 'standard' | 'accessible',
    amount: number,
  ) => {
    console.log('🤔 LocationModal onUpdateFixtureCount:', fixtureName, fixtureType, amount);
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[restroomToAdd][fixtureName][`${fixtureType}Count`] =
        updatedInfo[restroomToAdd][fixtureName][`${fixtureType}Count`] + amount;
      return updatedInfo;
    });
  };

  // * private restroom
  const onUpdateRoomCount = (amount: number) => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[restroomToAdd].roomCount = updatedInfo[restroomToAdd].roomCount + amount;
      return updatedInfo;
    });
  };

  // * private restroom
  const onUpdateFixtureState = (fixtureName: 'urinal' | 'toilet', fixtureType: 'standard' | 'accessible') => {
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const capitalizedFixtureName = fixtureName.charAt(0).toUpperCase() + fixtureName.slice(1);
      const capitalizedFixtureType = fixtureType.charAt(0).toUpperCase() + fixtureType.slice(1);
      updatedInfo[restroomToAdd][fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`] =
        !updatedInfo[restroomToAdd][fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`];
      return updatedInfo;
    });
  };

  // * add restroom image(s)
  const onAddRestroomImages = (imageFiles: any) => {
    console.log('🤔 LocationModal onAddRestroomImages:', JSON.stringify(imageFiles, null, 2));
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[restroomToAdd].images.push(...imageFiles);
      return updatedInfo;
    });
  };

  // * delete restroom image
  const onDeleteRestroomImage = (imageUri: string) => {
    console.log('🤔 LocationModal onDeleteRestroomImage:', imageUri);
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      updatedInfo[restroomToAdd].images = updatedInfo[restroomToAdd].images.filter((image) => image.uri !== imageUri);
      return updatedInfo;
    });
  };

  // * replace restroom image
  const onReplaceRestroomImage = (prevImageUri: string, newImageFile: any) => {
    console.log('🤔 LocationModal onReplaceRestroomImage:', JSON.stringify(newImageFile, null, 2));
    setRestroomsInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo[restroomToAdd].images.findIndex((image) => image.uri === prevImageUri);
      // console.log('💋💋💋 index:', index);
      // console.log('💋💋💋 1️⃣', prevInfo[restroomToAdd].images[0].uri);
      updatedInfo[restroomToAdd].images[index] = newImageFile;
      // console.log('💋💋💋 2️⃣', updatedInfo[restroomToAdd].images[0].uri);
      // updatedInfo[restroomToAdd].images[index].uri = newImageFile.uri; // ! not sure if this is better -> kinda risky since we're assuming that 'name' and 'type' is the same for all image files
      return updatedInfo;
    });
  };

  // const deleteLocation = (locationId: string) => {
  //   setFloors((prevFloors) => {
  //     const floorIndex = prevFloors.findIndex((floor) =>
  //       floor.locations.some((location) => location.id === locationId),
  //     );
  //     const updatedFloors = [...prevFloors];
  //     const updatedLocations = updatedFloors[floorIndex].locations.filter((location) => location.id !== locationId);
  //     updatedFloors[floorIndex].locations = updatedLocations;
  //     return updatedFloors;
  //   });
  // };

  const getHeaderTitles = () => {
    switch (currentStepIndex) {
      case 0:
        return 'Location Info';
      case 1:
        switch (restroomToAdd) {
          case 'male_shared':
            return "Men's Shared Restroom Info";
          case 'male_private':
            return "Men's Private Restroom Info";
          case 'female_shared':
            return "Women's Shared Restroom Info";
          case 'female_private':
            return "Women's Private Restroom Info";
          case 'unisex_shared':
            return 'Unisex Shared Restroom Info';
          case 'unisex_private':
            return 'Unisex Private Restroom Info';
          default: // do nothing
            return 'THIS SHOULDNT SHOW';
        }
      default: // do nothing
        return 'THIS SHOULDNT SHOW EITHER';
    }
  };

  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return (
          <LocationInfo
            locationInfo={locationInfo}
            setLocationInfo={setLocationInfo}
            showLocationPhotoErrorMessage={showLocationPhotoErrorMessage}
            setShowLocationPhotoErrorMessage={setShowLocationPhotoErrorMessage}
            showFloorCodeErrorMessage={showFloorCodeErrorMessage}
            setShowFloorCodeErrorMessage={setShowFloorCodeErrorMessage}
            showLocationDescriptionErrorMessage={showLocationDescriptionErrorMessage}
            setShowLocationDescriptionErrorMessage={setShowLocationDescriptionErrorMessage}
            showRestroomsErrorMessage={showRestroomsErrorMessage}
            setShowRestroomsErrorMessage={setShowRestroomsErrorMessage}
            restroomsInfo={restroomsInfo}
            setRestroomsInfo={setRestroomsInfo}
            setRestroomToAdd={setRestroomToAdd}
            goToNextStep={goToNextStep}
          />
        );
      case 1:
        switch (restroomToAdd) {
          case 'male_shared':
          case 'female_shared':
          case 'unisex_shared':
            return (
              <SharedRestroomInfo
                genderAndType={restroomToAdd}
                selectedRestroomInfo={restroomsInfo[restroomToAdd]}
                onUpdateFixtureCount={onUpdateFixtureCount}
                onAddImages={onAddRestroomImages}
                onDeleteImage={onDeleteRestroomImage}
                onReplaceImage={onReplaceRestroomImage}
              />
            );
          case 'male_private':
          case 'female_private':
          case 'unisex_private':
            return (
              <PrivateRestroomInfo
                genderAndType={restroomToAdd}
                selectedRestroomInfo={restroomsInfo[restroomToAdd]}
                onUpdateRoomCount={onUpdateRoomCount}
                onUpdateFixtureState={onUpdateFixtureState}
                onAddImages={onAddRestroomImages}
                onDeleteImage={onDeleteRestroomImage}
                onReplaceImage={onReplaceRestroomImage}
              />
            );
          default: // do nothing
            return <Text>THIS SHOULDNT SHOW</Text>;
        }
      default:
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return (
    <FullscreenModal
      headerTitleText={getHeaderTitles()}
      headerLeftButtonIcon={currentStepIndex === 1 ? 'chevron_left' : undefined}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressLeftHeaderButton={goToPreviousStep}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {renderCurrentStepScreen()}
      </ScrollView>

      <Button
        text={currentStepIndex === 0 ? 'Done' : 'Add'}
        buttonShapeType={'rounded_corners'}
        // isDisabled={isButtonDisabled()}
        onPress={isButtonDisabled() ? onPressDoneDisabled : onPressDone}
        textStyle={isButtonDisabled() && styles.done_button_text_disabled}
        buttonStyle={[styles.done_button, isButtonDisabled() && styles.done_button_disabled]}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 51 + 24,
    // borderColor: 'orange',
    // borderWidth: 5,
  },

  done_button: {
    position: 'absolute',
    right: 0,
    bottom: BOTTOM_INSET,
    left: 0,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
  done_button_disabled: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  done_button_text_disabled: {
    color: fontColors.LIGHT_GRAY,
  },
});

export default LocationModal;
