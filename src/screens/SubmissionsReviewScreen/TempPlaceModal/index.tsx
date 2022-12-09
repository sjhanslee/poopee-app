import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button, FullscreenModal, Text } from '@components';
import FloorInfo from '../FloorsLocationsAndRestroomsInfo/FloorInfo';
import RestroomLocationInfo from '../FloorsLocationsAndRestroomsInfo/RestroomLocationInfo';
import RestroomInfo from '../FloorsLocationsAndRestroomsInfo/RestroomInfo';
import { BOTTOM_INSET, defaultStyles } from '@constants';

type TempPlaceModalProps = {
  placeType: 'multi_floor_place' | 'single_floor_place' | 'public_restroom';
  restroomToAdd:
    | 'male_shared'
    | 'male_private'
    | 'female_shared'
    | 'female_private'
    | 'unisex_shared'
    | 'unisex_private'
    | '';
  setRestroomToAdd: any;
  // floorMapImageUrl: string;
  isVisible: boolean;
  onClose: () => void; // ! naming?
};

const TempPlaceModal = ({
  placeType,
  restroomToAdd,
  setRestroomToAdd,
  // floorMapImageUrl,
  isVisible,
  onClose,
}: TempPlaceModalProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  // const [restroomToAdd, setRestroomToAdd] = useState('');

  useEffect(() => {
    switch (placeType) {
      case 'multi_floor_place':
        // do nothing since currentStepIndex is already 0
        break;
      case 'single_floor_place':
        setCurrentStepIndex(1);
        break;
      case 'public_restroom':
        setCurrentStepIndex(2);
        break;
      default: // do nothing
        break;
    }
  }, [placeType]);

  const goToNextStep = () => {
    setCurrentStepIndex((prevStep) => prevStep + 1);
  };

  const goToPreviousStep = () => {
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  // todo: refactor
  const onPressDone = () => {
    switch (placeType) {
      case 'multi_floor_place':
        if (currentStepIndex === 0) {
          onClose();
        } else {
          goToPreviousStep();
        }
        break;
      case 'single_floor_place':
        if (currentStepIndex === 1) {
          onClose();
        } else {
          goToPreviousStep();
        }
        break;
      case 'public_restroom':
        if (currentStepIndex === 2) {
          onClose();
        } else {
          goToPreviousStep();
        }
        break;
      default:
        break;
    }
  };

  const getHeaderTitles = () => {
    switch (currentStepIndex) {
      case 0:
        return 'Floor Info';
      case 1:
        return 'Restroom Location Info';
      case 2:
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
          <FloorInfo
            // setFloors={}
            onPressAddRestroomLocation={goToNextStep}
          />
        );
      case 1:
        return <RestroomLocationInfo setRestroomToAdd={setRestroomToAdd} onPressRestroom={goToNextStep} />;
      case 2:
        switch (restroomToAdd) {
          case 'male_shared':
          case 'female_shared':
          case 'unisex_shared':
            return <RestroomInfo restroomGenderAndType={restroomToAdd} />;
          case 'male_private':
          case 'female_private':
          case 'unisex_private':
            return <Text>PRIVATE RESTROOM FORMAT (WORK ON IT)</Text>;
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
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onClose}
    >
      <Text style={{ borderColor: 'purple', borderWidth: 20 }}>TempPlaceModal</Text>

      {renderCurrentStepScreen()}

      <Button
        text={'Done'}
        buttonShapeType={'rounded_corners'}
        onPress={onPressDone}
        buttonStyle={styles.done_button}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
  done_button: {
    position: 'absolute',
    right: 0,
    bottom: BOTTOM_INSET,
    left: 0,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
});

export default TempPlaceModal;
