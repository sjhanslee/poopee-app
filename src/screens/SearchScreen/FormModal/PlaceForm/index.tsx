import React from 'react';
// import { View } from 'react-native';
import { Text } from '@components';
import CoordinatesInfo from './CoordinatesInfo';
import PlaceMainInfo from './PlaceMainInfo';
// import LocationsInfo from './LocationsInfo';
import Locations2Info from './Locations2Info';
import PlaceAdditionalInfo from './PlaceAdditionalInfo';

interface PlaceFormProps {
  currentStepIndex: number;
  goToNextStep: () => void;

  placeInfo: any;
  setPlaceInfo: (prevInfo: any) => void;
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

  placeInfo,
  setPlaceInfo,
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
          <CoordinatesInfo
            coordinates={placeInfo.coordinates}
            setPlaceInfo={setPlaceInfo}
            goToNextStep={goToNextStep}
          />
        );
      case 1:
        return (
          <PlaceMainInfo // change component name to PlaceMainInfo?
            placeInfo={placeInfo}
            setPlaceInfo={setPlaceInfo}
            showNameErrorMessage={showNameErrorMessage}
            setShowNameErrorMessage={setShowNameErrorMessage}
            showCategoryErrorMessage={showCategoryErrorMessage}
            setShowCategoryErrorMessage={setShowCategoryErrorMessage}
          />
        );
      case 2:
        // return <LocationsInfo floors={floors} setFloors={setFloors} />;
        return <Locations2Info floors={floors} setFloors={setFloors} />;
      case 3:
        return <PlaceAdditionalInfo items={placeInfo.items} setPlaceInfo={setPlaceInfo} />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return renderCurrentStepScreen();
  // return <View style={{ flex: 1, borderColor: 'red', borderWidth: 5 }}>{renderCurrentStepScreen()}</View>;
};

export default PlaceForm;
