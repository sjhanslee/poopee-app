import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, Text } from '@components';
import SharedRestroomInfo from '../../../PlaceForm/LocationsInfo/LocationModal/SharedRestroomInfo'; // todo: update import route
import PrivateRestroomInfo from '../../../PlaceForm/LocationsInfo/LocationModal/PrivateRestroomInfo'; // todo: update import route
import { BOTTOM_INSET, defaultStyles } from '@constants';

type SharedRestroom = {
  isPresent: boolean;
  images: any[];
  // general: {},
  urinal: { standardCount: number; hasTroughUrinal: boolean };
  toilet: { standardCount: number; accessibleCount: number };
  // sink: { faucetCount: number },
};

type PrivateRestroom = {
  isPresent: boolean;
  roomCount: number;
  images: any[];
  // general: {},
  urinal: { standardCount: number; hasTroughUrinal: boolean };
  toilet: { standardCount: number; accessibleCount: number };
  // sink: { faucetCount: number },
};

type RestroomModalProps = {
  restroomInfo: any;
  setFloors: any;
  // setRestroomsInfo: any;
  genderAndType: string;
  // | 'male_shared'
  // | 'male_private'
  // | 'female_shared'
  // | 'female_private'
  // | 'unisex_shared'
  // | 'unisex_private'
  // | '';
  isVisible: boolean;
  onClose: () => void;
};

const RestroomModal = ({
  restroomInfo,
  setFloors,
  // setRestroomsInfo, // ! deleted in PublicRestroomMainInfo file
  genderAndType,
  isVisible,
  onClose,
}: RestroomModalProps) => {
  const [restroom, setRestroom] = useState<SharedRestroom | PrivateRestroom>(restroomInfo); // ! not sure if good practice
  // const [restroom, setRestroom] = useState<SharedRestroom | PrivateRestroom>({
  //   isPresent: false,
  //   roomCount: 0,
  //   images: [],
  //   // general: {},
  //   urinal: { standardCount: 0, hasTroughUrinal: false },
  //   toilet: { standardCount: 0, accessibleCount: 0 },
  //   // sink: { faucetCount: number },
  // });
  console.log('✅ RestroomModal restroom:', JSON.stringify(restroom, null, 2));

  useEffect(() => {
    console.log('🔥 RestroomModal MOUNT');
    setRestroom(restroomInfo);

    return () => console.log('❌ RestroomModal UNMOUNT');
  }, []);

  const onPressDone = () => {
    console.log('RestroomModal onPressDone');
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const gender = genderAndType.split('_')[0];
      const restroomType = genderAndType.split('_')[1];
      const index = prevFloors[0].locations[0].restrooms.findIndex(
        (restroom) => restroom.gender === gender && restroom.type === restroomType,
        // (restroom) => `${restroom.gender}_${restroom.type}` === genderAndType,
      );
      // const updatedRestroom = { ...prevFloors[0].locations[0].restrooms[index] };
      const isSharedRestroom = restroomType === 'shared';
      const updatedRestroom = isSharedRestroom
        ? {
            gender,
            type: restroomType,
            images: restroom.images,
            urinal: restroom.urinal,
            toilet: restroom.toilet,
          }
        : {
            gender,
            type: restroomType,
            roomCount: restroom.roomCount,
            images: restroom.images,
            urinal: restroom.urinal,
            toilet: restroom.toilet,
          };
      updatedFloors[0].locations[0].restrooms[index] = updatedRestroom;
      return updatedFloors;
    });

    onClose();
  };

  // * shared restroom
  const onUpdateFixtureCount = (
    fixtureName: 'urinal' | 'toilet',
    fixtureType: 'standard' | 'accessible',
    amount: number,
  ) => {
    console.log('🤔 RestroomModal onUpdateFixtureCount:', fixtureName, fixtureType, amount);
    setRestroom((prevInfo) => {
      const updatedRestroom = { ...prevInfo };
      updatedRestroom[fixtureName][`${fixtureType}Count`] =
        updatedRestroom[fixtureName][`${fixtureType}Count`] + amount;
      return updatedRestroom;
    });
  };

  // * private restroom
  const onUpdateRoomCount = (amount: number) => {
    setRestroom((prevInfo) => {
      const updatedRestroom = { ...prevInfo };
      updatedRestroom.roomCount = updatedRestroom.roomCount + amount;
      return updatedRestroom;
    });
  };

  // * private restroom
  const onUpdateFixtureState = (fixtureName: 'urinal' | 'toilet', fixtureType: 'standard' | 'accessible') => {
    setRestroom((prevInfo) => {
      const updatedRestroom = { ...prevInfo };
      const capitalizedFixtureName = fixtureName.charAt(0).toUpperCase() + fixtureName.slice(1);
      const capitalizedFixtureType = fixtureType.charAt(0).toUpperCase() + fixtureType.slice(1);
      updatedRestroom[fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`] =
        !updatedRestroom[fixtureName][`has${capitalizedFixtureType}${capitalizedFixtureName}`];
      return updatedRestroom;
    });
  };

  // * add restroom image(s)
  const onAddImages = (imageFiles: any) => {
    console.log('🤔 RestroomModal onAddImages:', JSON.stringify(imageFiles, null, 2));
    setRestroom((prevInfo) => {
      const updatedRestroom = { ...prevInfo };
      updatedRestroom.images.push(...imageFiles);
      return updatedRestroom;
    });
  };

  // * delete restroom image
  const onDeleteImage = (imageUri: string) => {
    console.log('🤔 RestroomModal onDeleteImage:', imageUri);
    setRestroom((prevInfo) => {
      const updatedRestroom = { ...prevInfo };
      updatedRestroom.images = updatedRestroom.images.filter((image) => image.uri !== imageUri);
      return updatedRestroom;
    });
  };

  // * replace restroom image
  const onReplaceImage = (prevImageUri: string, newImageFile: any) => {
    console.log('🤔 RestroomModal onReplaceImage:', JSON.stringify(newImageFile, null, 2));
    setRestroom((prevInfo) => {
      const updatedRestroom = { ...prevInfo };
      const index = updatedRestroom.images.findIndex((image) => image.uri === prevImageUri);
      // console.log('💋💋💋 index:', index);
      // console.log('💋💋💋 1️⃣', prevInfo.images[0].uri);
      updatedRestroom.images[index] = newImageFile;
      // console.log('💋💋💋 2️⃣', updatedRestroom.images[0].uri);
      // updatedRestroom.images[index].uri = newImageFile.uri; // ! not sure if this is better -> kinda risky since we're assuming that 'name' and 'type' is the same for all image files
      return updatedRestroom;
    });
  };

  const getHeaderTitles = () => {
    switch (genderAndType) {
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
  };

  const renderScreen = () => {
    switch (genderAndType) {
      case 'male_shared':
      case 'female_shared':
      case 'unisex_shared':
        return (
          <SharedRestroomInfo
            genderAndType={genderAndType}
            selectedRestroomInfo={restroom}
            onUpdateFixtureCount={onUpdateFixtureCount}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
          />
        );
      case 'male_private':
      case 'female_private':
      case 'unisex_private':
        return (
          <PrivateRestroomInfo
            genderAndType={genderAndType}
            selectedRestroomInfo={restroom}
            onUpdateRoomCount={onUpdateRoomCount}
            onUpdateFixtureState={onUpdateFixtureState}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
          />
        );
      default: // do nothing
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return (
    <FullscreenModal
      headerTitleText={getHeaderTitles()}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      // onPressRightHeaderButton={onPressClose}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {renderScreen()}
      </ScrollView>

      <Button
        text={'Add'}
        buttonShapeType={'rounded_corners'}
        // isDisabled={isButtonDisabled()}
        onPress={onPressDone}
        // textStyle={isButtonDisabled() && styles.done_button_text_disabled}
        buttonStyle={styles.done_button}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  wrapper: {},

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
});

export default RestroomModal;
