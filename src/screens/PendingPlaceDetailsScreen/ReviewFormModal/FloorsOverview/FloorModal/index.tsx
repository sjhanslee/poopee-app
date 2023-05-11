import React, { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import DraggableLocationItems from './DraggableLocationItems'; // * created component in order to wrap draggable flatlist with gestureHandlerRootHOC (this component has FullscreenModal so can't do it here)
import { Button } from '@atoms';
import { BottomButton } from '@molecules';
import { FullscreenModal } from '@organisms';
import { LocationModal } from '@templates';
import { useToggle, useTranslation } from '@hooks';
import { LocationInput } from '@types';
import { BOTTOM_INSET } from '@constants';

// todo: add translations to Alerts
// todo (after MVP): create an organism with content from ListHeaderComponent (it's also used in LocationModal)

/*
  * PROPS:
  - initialFloorCode (to display headerTitle)
  - initialLocations
  * STATES:
  - locations
  - selectedFloorCode
  - (FUTURE) floorMapImageUrl
  - (FUTURE) floorMapCoordinates
*/

interface FloorModalProps {
  initialLocations: any[];
  initialFloorCode: string;
  isVisible: boolean;
  onClose: () => void;
  onDone: (floorCode: string, locations: LocationInput[]) => void;
}

const FloorModal = ({ initialLocations = [], initialFloorCode = '', isVisible, onClose, onDone }: FloorModalProps) => {
  const [showFloorTextField, toggleFloorTextField] = useToggle();
  const [showLocationModal, toggleLocationModal] = useToggle();
  const { t } = useTranslation();

  // * floor-related states
  const [floorCode, setFloorCode] = useState<string>(initialFloorCode); // ! needed for new floors only? aka this is a new floor modal
  const [locations, setLocations] = useState<LocationInput[]>(initialLocations);
  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState<boolean>(false); // !

  // * location-related states
  const [selectedLocationIndex, setSelectedLocationIndex] = useState<number>(-1);

  // console.log('FloorModal floorCode:', floorCode);
  // console.log('🌸 FloorModal locations:', JSON.stringify(locations, null, 2));
  // console.log('FloorModal floorCode state:', floorCode, JSON.stringify(locations, null, 2));

  const isNewFloor = !initialFloorCode;

  // * FLOORS-RELATED
  const onPressFloorButton = (selectedFloorCode: string) => {
    setFloorCode(selectedFloorCode);
  };

  const onPressTypeFloor = () => {
    toggleFloorTextField(); // * show floor text field
  };

  const onChangeFloorCode = (text: string) => {
    setFloorCode(text);
  };

  const onBlurFloorCodeField = () => {
    setShowFloorCodeErrorMessage(!floorCode.length);
  };

  // * LOCATIONS-RELATED
  // ! not sure if better to just use location index instead of imageUrl as parameter
  const onPressLocationItem = (locationImageUrl: string) => {
    const locationIndex = locations.findIndex((location) => location.imageUrls[0] === locationImageUrl);
    setSelectedLocationIndex(locationIndex);
    toggleLocationModal(); // * show location modal
  };

  const deleteLocationItem = (locationImageUrl: string) => {
    setLocations((prevLocations) => {
      return prevLocations.filter((location) => location.imageUrls[0] !== locationImageUrl);
    });
  };

  const onPressDeleteLocation = (locationImageUrl: string) => {
    Alert.alert('Delete', 'Are you sure you want to delete this location?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Delete', onPress: () => deleteLocationItem(locationImageUrl) },
    ]);
  };

  const onDragEndLocationItem = (updatedLocations: LocationInput[]) => {
    setLocations(updatedLocations);
  };

  // * LOCATION MODAL-RELATED
  const onPressAddALocation = () => {
    toggleLocationModal(); // * show location modal
  };

  const onPressCloseLocationModal = () => {
    toggleLocationModal(); // * hide location modal
    setSelectedLocationIndex(-1); // * initialize selectedLocationIndex
  };

  const addNewLocation = (location: LocationInput) => {
    const { description, imageUrls, restrooms } = location; // _id, floorCode
    const newLocation = {
      description,
      imageUrls,
      restrooms,
    }; // add _id or not?
    setLocations((prevLocations) => [...prevLocations, newLocation]);
  };

  const editLocation = (location: LocationInput) => {
    const { description, imageUrls, restrooms } = location; // _id, floorCode
    setLocations((prevLocations) => {
      const updatedLocations = [...prevLocations];
      updatedLocations[selectedLocationIndex] = {
        ...prevLocations[selectedLocationIndex], // ! fix red line
        description,
        imageUrls,
        restrooms,
      };
      return updatedLocations;
    });
  };

  const onPressDoneLocationModal = (currentFloorCode: string, location: LocationInput) => {
    // console.log('onPressDoneLocationModal:', JSON.stringify(location, null, 2));
    const isNewLocation = selectedLocationIndex === -1;
    if (isNewLocation) {
      addNewLocation(location); // * adding a new location
    } else {
      editLocation(location); // * editing a location
    }
  };

  // * FLOOR MODAL-RELATED
  const onPressClose = () => {
    // ! changedLocations currently doesn't detect different ordering of restrooms array, but it's trivial so will move on
    const changedLocations =
      initialLocations.length !== locations.length || JSON.stringify(initialLocations) !== JSON.stringify(locations);
    // * if info has been added/editted, alert user
    if (changedLocations) {
      Alert.alert(
        'Discard unsaved changes?',
        "If you proceed, you will lose all the changes you've made. This cannot be undone.",
        [
          { text: 'Keep editing', onPress: () => console.log('Keep editing Pressed'), style: 'cancel' },
          { text: 'Lose changes', onPress: onClose }, // * close location modal
        ],
      );
    } else {
      onClose(); // * if no info has been added/editted, close modal
    }
  };

  const onPressDone = () => {
    onDone(floorCode, locations); // * call function to update floor in upper state (if isNewFloor and is trying to add an existing floorCode, will alert user)
    // onClose(); // ! will add hide modal logic in FloorsOverview -> onDoneFloorModal instead
  };

  return (
    <FullscreenModal
      headerTitleText={initialFloorCode || t('floor_modal.new_floor')}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <DraggableLocationItems
        floorCode={floorCode}
        locations={locations}
        isNewFloor={isNewFloor}
        showFloorCodeErrorMessage={showFloorCodeErrorMessage}
        showFloorTextField={showFloorTextField}
        onPressFloorButton={onPressFloorButton}
        onPressTypeFloor={onPressTypeFloor}
        onChangeFloorCode={onChangeFloorCode}
        onBlurFloorCodeField={onBlurFloorCodeField}
        onPressLocationItem={onPressLocationItem}
        onPressDeleteLocation={onPressDeleteLocation}
        onDragEndLocationItem={onDragEndLocationItem}
      />

      <Button
        text={t('floor_modal.add_a_new_location')}
        isFloating
        onPress={onPressAddALocation}
        buttonStyle={styles.add_a_new_location_button}
      />

      <BottomButton text={t('common.done')} isDisabled={!floorCode} onPress={onPressDone} />

      <>
        {showLocationModal && (
          <LocationModal
            initialLocation={locations[selectedLocationIndex]}
            initialFloorCode={floorCode} // ! not sure about this prop
            isAdminMode // * will hide floor section
            isVisible={showLocationModal}
            onClose={onPressCloseLocationModal}
            onDone={onPressDoneLocationModal}
          />
        )}
      </>
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  add_a_new_location_button: {
    position: 'absolute',
    bottom: BOTTOM_INSET + 51 + 12 + 24, // * bottom inset + button height + marginTop (12) + 24
    alignSelf: 'center',
  },
});

export default FloorModal;
