import React from 'react';
// import { View } from 'react-native';
import { Text } from '@atoms';
import { AdditionalInfoContent, CoordinatesInfoContent } from '@templates';
import PublicRestroomMainInfo from './PublicRestroomMainInfo';
// import PlaceMainInfo from '../PlaceForm/PlaceMainInfo'; // todo: update import route

type PublicRestroomFormProps = {
  currentStepIndex: number;
  goToNextStep: () => void; // ! delete
  onPressNext: () => void;

  place: any;
  setPlace: (prevInfo: any) => void;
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
  goToNextStep, // ! delete
  onPressNext,

  place,
  setPlace,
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
          <CoordinatesInfoContent
            initialPlaceCoordinates={place.coordinates}
            setPlace={setPlace}
            goToNextStep={goToNextStep}
            // onPressNext={onPressNext} // ! delete
          />
        );
      case 1:
        return (
          <PublicRestroomMainInfo // change component name to PlaceMainInfo?
            place={place} // ! only using name and imageUrls -> don't use 'place' object as prop (minimize prop)
            setPlace={setPlace}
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
        return <AdditionalInfoContent items={place.items} setPlace={setPlace} />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return renderCurrentStepScreen();
  // return <View style={{ flex: 1, borderColor: 'green', borderWidth: 5 }}>{renderCurrentStepScreen()}</View>;
};

export default PublicRestroomForm;
