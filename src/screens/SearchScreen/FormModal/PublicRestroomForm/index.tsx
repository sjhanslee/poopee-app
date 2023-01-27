import React from 'react';
// import { View } from 'react-native';
import { Text } from '@components';
import CoordinatesInfo from '../PlaceForm/CoordinatesInfo'; // todo: update import route
import PublicRestroomMainInfo from './PublicRestroomMainInfo';
// import PlaceMainInfo from '../PlaceForm/PlaceMainInfo'; // todo: update import route
import PlaceAdditionalInfo from '../PlaceForm/PlaceAdditionalInfo'; // todo: update import route

type PublicRestroomFormProps = {
  currentStepIndex: number;
  goToNextStep: () => void;

  placeInfo: any;
  setPlaceInfo: (prevInfo: any) => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showPlacePhotoErrorMessage: boolean;
  setShowPlacePhotoErrorMessage: any;
  showRestroomsErrorMessage: boolean;
  setShowRestroomsErrorMessage: any;

  floors: any;
  setFloors: any;
};

const PublicRestroomForm = ({
  currentStepIndex,
  goToNextStep,

  placeInfo,
  setPlaceInfo,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showPlacePhotoErrorMessage,
  setShowPlacePhotoErrorMessage,
  showRestroomsErrorMessage,
  setShowRestroomsErrorMessage,

  floors,
  setFloors,
}: PublicRestroomFormProps) => {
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
          <PublicRestroomMainInfo // change component name to PlaceMainInfo?
            placeInfo={placeInfo}
            setPlaceInfo={setPlaceInfo}
            floors={floors}
            setFloors={setFloors}
            showNameErrorMessage={showNameErrorMessage}
            setShowNameErrorMessage={setShowNameErrorMessage}
            showPlacePhotoErrorMessage={showPlacePhotoErrorMessage}
            setShowPlacePhotoErrorMessage={setShowPlacePhotoErrorMessage}
            showRestroomsErrorMessage={showRestroomsErrorMessage}
            setShowRestroomsErrorMessage={setShowRestroomsErrorMessage}
          />
        );
      case 2:
        return <PlaceAdditionalInfo items={placeInfo.items} setPlaceInfo={setPlaceInfo} />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return renderCurrentStepScreen();
  // return <View style={{ flex: 1, borderColor: 'green', borderWidth: 5 }}>{renderCurrentStepScreen()}</View>;
};

export default PublicRestroomForm;
