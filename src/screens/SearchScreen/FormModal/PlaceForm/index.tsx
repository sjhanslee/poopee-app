import React from 'react';
// import { View } from 'react-native';
import { Text } from '@atoms';
import { AdditionalInfoContent, CoordinatesInfoContent } from '@templates';
import PlaceMainInfo from './PlaceMainInfo';
import LocationsInfo from './LocationsInfo';

interface PlaceFormProps {
  currentStepIndex: number;
  goToNextStep: () => void;

  place: any;
  setPlace: (prevInfo: any) => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;

  floors: any;
  setFloors: any;
}

const PlaceForm = ({
  currentStepIndex,
  goToNextStep,

  place,
  setPlace,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,

  floors,
  setFloors,
}: PlaceFormProps) => {
  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return (
          <CoordinatesInfoContent
            initialPlaceCoordinates={place.coordinates}
            setPlace={setPlace}
            goToNextStep={goToNextStep}
          />
        );
      case 1:
        return (
          <PlaceMainInfo
            place={place}
            setPlace={setPlace}
            showNameErrorMessage={showNameErrorMessage}
            setShowNameErrorMessage={setShowNameErrorMessage}
            showCategoryErrorMessage={showCategoryErrorMessage}
            setShowCategoryErrorMessage={setShowCategoryErrorMessage}
          />
        );
      case 2:
        return <LocationsInfo floors={floors} setFloors={setFloors} />;
      case 3:
        return <AdditionalInfoContent items={place.items} setPlace={setPlace} />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return renderCurrentStepScreen();
  // return <View style={{ flex: 1, borderColor: 'red', borderWidth: 5 }}>{renderCurrentStepScreen()}</View>;
};

export default PlaceForm;
