import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@components';
import FloorsInfo from './FloorsInfo';
import FloorInfo from './FloorInfo';
import RestroomLocationInfo from './RestroomLocationInfo';
import RestroomInfo from './RestroomInfo';
import TempPlaceModal from '../TempPlaceModal';

type FloorsLocationsAndRestroomsStackProps = {
  placeType: 'multi_floor_place' | 'single_floor_place' | 'public_restroom';
  floors: any;
  setFloors: any;
};

const FloorsLocationsAndRestroomsInfo = ({ placeType, floors, setFloors }: FloorsLocationsAndRestroomsStackProps) => {
  console.log('FloorsLocationsAndRestroomsInfo:');
  const [screenIndex, setScreenIndex] = useState(0);
  const [showPlaceModal, setShowPlaceModal] = useState(false);

  const [restroomToAdd, setRestroomToAdd] = useState('');

  const togglePlaceModalVisibility = () => {
    setShowPlaceModal((prevState) => !prevState);
  };

  useEffect(() => {
    switch (placeType) {
      case 'multi_floor_place':
        // setScreenIndex(0); // don't need
        break;
      case 'single_floor_place':
        setScreenIndex(1);
        break;
      case 'public_restroom':
        setScreenIndex(2);
        break;
      default: // do nothing
        break;
    }
  }, []);

  const renderScreen = () => {
    switch (screenIndex) {
      case 0:
        return (
          <FloorsInfo floors={floors} setFloors={setFloors} togglePlaceModalVisibility={togglePlaceModalVisibility} />
        );
      case 1:
        return (
          <FloorInfo
            // placeType={placeType} // todo: fix type error if this is used
            setFloors={setFloors}
            onPressAddRestroomLocation={togglePlaceModalVisibility}
          />
        );
      case 2:
        return (
          <RestroomLocationInfo
            setRestroomToAdd={setRestroomToAdd}
            onPressRestroom={togglePlaceModalVisibility}
            // goToNextStep={goToNextStep}
            // goToPreviousStep={goToPreviousStep}
          />
        );
      default: // do nothing
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return (
    <View style={styles.wrapper}>
      {renderScreen()}

      {showPlaceModal && (
        <TempPlaceModal
          placeType={placeType}
          restroomToAdd={restroomToAdd} // todo: fix type error
          setRestroomToAdd={setRestroomToAdd}
          isVisible={showPlaceModal}
          onClose={togglePlaceModalVisibility}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    borderColor: 'black',
    borderWidth: 5,
  },
});

export default FloorsLocationsAndRestroomsInfo;
