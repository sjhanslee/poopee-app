import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, Text } from '@components';
import { BOTTOM_INSET, defaultStyles } from '@constants';
import NewLocationInfo from './NewLocationInfo';
import SharedRestroomInfo from './SharedRestroomInfo';
import PrivateRestroomInfo from './PrivateRestroomInfo';

type NewLocationModalProps = {
  setFloors: any;
  isVisible: boolean;
  onClose: () => void;
};

const NewLocationModal = ({ setFloors, isVisible, onClose }: NewLocationModalProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [restroomToAdd, setRestroomToAdd] = useState('');

  const goToNextStep = () => {
    setCurrentStepIndex((prevStep) => prevStep + 1);
  };

  const goToPreviousStep = () => {
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const onPressDone = () => {
    // * if on SharedRestroomInfo/PrivateRestroomInfo, go back to NewLocationInfo
    if (currentStepIndex === 1) {
      goToPreviousStep();
    }
    // * if on NewLocationInfo, update floors state
    else {
      console.log('added new location !');
      onClose();
    }
  };

  const getHeaderTitles = () => {
    switch (currentStepIndex) {
      case 0:
        return 'Restroom Location Info';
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
        return <NewLocationInfo setRestroomToAdd={setRestroomToAdd} onPressRestroom={goToNextStep} />;
      case 1:
        switch (restroomToAdd) {
          case 'male_shared':
          case 'female_shared':
          case 'unisex_shared':
            return <SharedRestroomInfo restroomGenderAndType={restroomToAdd} />;
          case 'male_private':
          case 'female_private':
          case 'unisex_private':
            return <PrivateRestroomInfo restroomGenderAndType={restroomToAdd} />;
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
      hasMarginTop
    >
      <Text style={{ borderColor: 'red', borderWidth: 20 }}>NewLocationModal</Text>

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

export default NewLocationModal;
