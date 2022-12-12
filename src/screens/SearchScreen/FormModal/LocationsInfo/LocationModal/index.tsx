import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button, FullscreenModal, Text } from '@components';
import LocationInfo from './LocationInfo';
import SharedRestroomInfo from './SharedRestroomInfo';
import PrivateRestroomInfo from './PrivateRestroomInfo';
import { BOTTOM_INSET, colors, defaultStyles, fontColors } from '@constants';

// todo: should use same state format (restroomsInfo (object) & floor -> location -> restrooms? (array))
// todo: fix bug when changing floor name of location editted, not created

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
  isVisible: boolean;
  onClose: () => void;
};

const LocationModal = ({
  selectedLocationInfo,
  setSelectedLocationInfo,
  setFloors,
  isVisible,
  onClose,
}: LocationModalProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0 | 1

  const [locationId, setLocationId] = useState('');
  const [floorCode, setFloorCode] = useState('');
  // const [floorCode, setFloorCode] = useState('floor_3');
  const [locationDescription, setLocationDescription] = useState('');
  // const [locationDescription, setLocationDescription] = useState('in the back');
  const [locationImageUrl, setLocationImageUrl] = useState('');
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
      roomCount: 0,
      images: [],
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
      roomCount: 0,
      images: [],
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
      roomCount: 0,
      images: [],
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
  });
  // console.log('🇺🇸 restroomsInfo:', JSON.stringify(restroomsInfo, null, 2));

  const [restroomToAdd, setRestroomToAdd] = useState('');

  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState(false);
  const [showLocationDescriptionErrorMessage, setShowLocationDescriptionErrorMessage] = useState(false);
  const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);

  const scrollRef = useRef(null);

  const hasNotAddedRestroomInfo = !TEMP_RESTROOMS.some((restroom) => {
    const { gender, type } = restroom;
    return restroomsInfo[`${gender}_${type}`].isPresent;
  });

  // * scroll to top when switching between LocationInfo and RestroomInfo screens
  useEffect(() => {
    scrollRef?.current?.scrollTo({
      y: 0,
      animated: false,
    });
  }, [currentStepIndex]);

  useEffect(() => {
    if (Object.keys(selectedLocationInfo).length === 0) {
      return;
    }
    setLocationId(selectedLocationInfo.id);
    setFloorCode(selectedLocationInfo.floorCode);
    setLocationDescription(selectedLocationInfo.locationDescription);
    setLocationImageUrl(selectedLocationInfo.imageUrl);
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

  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return !floorCode || !locationDescription || hasNotAddedRestroomInfo;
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
    // * if disabled button is pressed
    if (isButtonDisabled()) {
      switch (currentStepIndex) {
        case 0:
          if (!floorCode) {
            setShowFloorCodeErrorMessage(true);
          }
          if (!locationDescription) {
            setShowLocationDescriptionErrorMessage(true);
          }
          if (hasNotAddedRestroomInfo) {
            setShowRestroomsErrorMessage(true);
          }
          return;
        case 1: // todo
          return;
        default: // do nothing
          return;
      }
    }

    // * if on SharedRestroomInfo/PrivateRestroomInfo, go back to LocationInfo
    if (currentStepIndex === 1) {
      goToPreviousStep();
    }
    // * if on LocationInfo, update floors state
    else {
      // * changing restroomsInfo object format into restrooms array format
      const updatedRestrooms = [];
      TEMP_RESTROOMS.forEach((restroom) => {
        const { gender, type } = restroom;
        const currentRestroom = restroomsInfo[`${gender}_${type}`];
        const isPresent = currentRestroom.isPresent;
        if (isPresent) {
          const isPrivateRestroom = type === 'private';
          console.log('✅isPrivateRestroom:', isPrivateRestroom);
          // * for private restroom
          if (isPrivateRestroom) {
            updatedRestrooms.push({
              gender: gender,
              type: type,
              roomCount: currentRestroom.roomCount,
              images: currentRestroom.images,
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
      console.log('updatedRestrooms:', JSON.stringify(updatedRestrooms, null, 2));

      // * update floors state
      setFloors((prevFloors) => {
        const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
        console.log('🎉floorIndex:', floorIndex);
        // * 1. if new floor
        if (floorIndex === -1) {
          return [
            ...prevFloors,
            {
              floorCode: floorCode,
              floorMapImageUrl: '',
              locations: [
                {
                  id: Math.random().toString(),
                  locationDescription: locationDescription,
                  imageUrl: locationImageUrl,
                  floorMapCoordinates: {},
                  restrooms: updatedRestrooms,
                },
              ],
            },
          ];
        }
        // * 2. if previously added floor
        else {
          const updatedFloors = [...prevFloors];
          const locationIndex = prevFloors[floorIndex].locations.findIndex((location) => location.id === locationId);
          console.log('❌ locationIndex:', locationIndex);
          // * 2-1. if new location
          if (locationIndex === -1) {
            updatedFloors[floorIndex].locations.push({
              id: Math.random().toString(),
              locationDescription: locationDescription,
              imageUrl: locationImageUrl,
              floorMapCoordinates: {},
              restrooms: updatedRestrooms,
            });
            return updatedFloors;
          }
          // * 2-2. if previously added location
          else {
            updatedFloors[floorIndex].locations[locationIndex] = {
              id: locationId, // unchanged
              locationDescription: locationDescription,
              imageUrl: locationImageUrl,
              floorMapCoordinates: {},
              restrooms: updatedRestrooms,
            };
            return updatedFloors;
          }
        }
      });

      onClose();
    }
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
            floorCode={floorCode}
            setFloorCode={setFloorCode}
            locationDescription={locationDescription}
            setLocationDescription={setLocationDescription}
            locationImageUrl={locationImageUrl}
            setLocationImageUrl={setLocationImageUrl}
            showFloorCodeErrorMessage={showFloorCodeErrorMessage}
            // setShowFloorCodeErrorMessage={setShowFloorCodeErrorMessage}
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
                setRestroomsInfo={setRestroomsInfo}
              />
            );
          case 'male_private':
          case 'female_private':
          case 'unisex_private':
            return (
              <PrivateRestroomInfo
                genderAndType={restroomToAdd}
                selectedRestroomInfo={restroomsInfo[restroomToAdd]}
                setRestroomsInfo={setRestroomsInfo}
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
        onPress={onPressDone}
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
