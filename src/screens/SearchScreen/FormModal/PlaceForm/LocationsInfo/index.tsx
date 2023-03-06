import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler'; // * needed for android
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button, Text } from '@atoms';
import { LocationItem } from '@molecules';
import { LocationModal } from '@templates';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

// TODO: work on component
// todo: rename gender_male icon to gender_male_standard
// todo (after MVP): create template (LocationListContent?) that LocationsInfo and FloorModal commonly shares

const DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON = 32; // 64
const TWO_BUTTONS_HEIGHT = 51;

type LocationsInfoProps = {
  floors: any;
  setFloors: any;
};

const LocationsInfo = gestureHandlerRootHOC(({ floors, setFloors }: LocationsInfoProps) => {
  const [selectedFloorCode, setSelectedFloorCode] = useState('');
  const [selectedLocationIndex, setSelectedLocationIndex] = useState<number>(-1);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);
  const selectedFloorLocations = selectedFloorIndex === -1 ? [] : floors[selectedFloorIndex].locations;
  const hasAddedLocation = floors.length > 0;
  const hasMultipleFloors = floors.length > 1;

  // * if there's no added location yet, automatically show LocationModal
  useEffect(() => {
    !hasAddedLocation && setTimeout(() => setShowLocationModal(true), 300);
  }, []);

  // * if there are already floors/locations added, set the first floor in floors array as the selected floor
  useEffect(() => {
    hasAddedLocation && setSelectedFloorCode(floors[0].floorCode);
  }, [hasAddedLocation]); // or no dependencies

  // * FLOORS-RELATED
  const onPressFloorButton = (floorCode: string) => {
    setSelectedFloorCode(floorCode); // * set selectedFloorCode
  };

  const onDragEndFloorButton = (updatedFloorsData) => {
    setFloors((prevFloors) => {
      const updatedFloors = updatedFloorsData.map((floor, index) => ({ ...floor, order: index }));
      return updatedFloors;
    });
  };

  // * LOCATIONS-RELATED
  const onPressLocationItem = (locationIndex: number) => {
    setSelectedLocationIndex(locationIndex); // * set selectedLocationIndex
    toggleLocationModalVisibility(); // * show location modal
  };

  const deleteLocation = (locationIndex: number) => {
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === selectedFloorCode);
      const isOnlyLocationOnFloor = updatedFloors[floorIndex].locations.length === 1;
      // * if only location on floor, delete floor object
      if (isOnlyLocationOnFloor) {
        // const newFloors = updatedFloors.filter((floor, index) => index !== floorIndex);
        const newFloors = updatedFloors.filter((floor) => floor.floorCode !== selectedFloorCode);
        return newFloors;
      }
      // * if one of many locations on floor, delete location object
      else {
        const updatedLocations = updatedFloors[floorIndex].locations.filter(
          (location, index) => index !== locationIndex,
        );
        updatedFloors[floorIndex].locations = updatedLocations;
        return updatedFloors;
      }
    });
  };

  // todo (later): find a neater way to set selectedFloorCode to the new first floor index after deleting an entire floor (perhaps using useEffect)
  const onDeleteLocation = (locationIndex: number) => {
    const isOnlyLocationInFloor = selectedFloorLocations.length === 1;
    const isOnlyFloor = floors.length === 1;
    if (isOnlyLocationInFloor) {
      if (isOnlyFloor) {
        setSelectedFloorCode(''); // * initialize selectedFloorCode
      } else {
        const nextIndex = selectedFloorIndex === 0 ? 1 : selectedFloorIndex - 1;
        const nextFloorCode = floors[nextIndex].floorCode;
        setSelectedFloorCode(nextFloorCode); // * set selectedFloorCode to a new first floor index after deleting an entire floor
      }
    }
    deleteLocation(locationIndex); // * delete location from floor in floors state
  };

  const onPressDeleteLocation = (locationIndex: number) => {
    Alert.alert('Delete', 'Are you sure you want to delete this location?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Delete', onPress: () => onDeleteLocation(locationIndex) },
    ]);
  };

  // * LOCATION MODAL-RELATED
  const toggleLocationModalVisibility = () => {
    setShowLocationModal((prevState) => !prevState);
  };

  const onPressCloseLocationModal = () => {
    toggleLocationModalVisibility(); // * hide location modal
    setSelectedLocationIndex(-1); // * initialize selectedLocationIndex
  };

  const onPressAddANewLocation = () => {
    toggleLocationModalVisibility(); // * show location modal
  };

  const addNewLocation = (location: any) => {
    const { floorCode, description, imageUrls, restrooms } = location;
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
      const isNewFloor = floorIndex === -1;
      if (isNewFloor) {
        updatedFloors.push({ floorCode, order: prevFloors.length, locations: [{ description, imageUrls, restrooms }] }); // * if new floor
      } else {
        updatedFloors[floorIndex].locations.push({ description, imageUrls, restrooms }); // * if previously added floor
      }
      return updatedFloors;
    });
  };

  // ! replaced initialFloorCode with selectedFloorCode, locationIndex with selectedLocationIndex
  const editLocation = (location: any) => {
    const { floorCode, description, imageUrls, restrooms } = location;
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const currentFloorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
      const initialFloorIndex = prevFloors.findIndex((floor) => floor.floorCode === selectedFloorCode);
      const initialFloor = prevFloors[initialFloorIndex]; // const initialFloor = updatedFloors[initialFloorIndex];
      const initialFloorOrder = initialFloor.order;
      const initialFloorLocationCount = initialFloor.locations.length;
      const isOnlyLocationInInitialFloor = initialFloorLocationCount === 1;
      const changedFloorCode = selectedFloorCode.length > 0 && selectedFloorCode !== floorCode;
      // * 🅰️ if CHANGED floorCode
      if (changedFloorCode) {
        const isNewFloor = currentFloorIndex === -1;
        // * 1️⃣ if changed to a new floor
        if (isNewFloor) {
          // * 1️⃣-1️⃣ is the only location in the initial floor
          if (isOnlyLocationInInitialFloor) {
            updatedFloors.splice(initialFloorIndex, 1); // * remove initial floor from floors
            // * subtract 1 from order number for floors with initially higher order numbers
            updatedFloors.forEach((floor) => {
              const isFloorOrderHigher = floor.order > initialFloorOrder;
              isFloorOrderHigher && floor.order--;
            });
          }
          // * 1️⃣-2️⃣ is one of many locations in the initial floor
          else {
            // ! replace with initialFloor if you can
            updatedFloors[initialFloorIndex].locations.splice(selectedLocationIndex, 1); // * remove location from initial floor
          }
          // * for BOTH 'only' and 'one of many'
          const newFloorIndex = isOnlyLocationInInitialFloor ? prevFloors.length - 1 : prevFloors.length; // - 1 since initial floor object is being moved aka deleted first
          const updatedFloor = { floorCode, order: newFloorIndex, locations: [{ description, imageUrls, restrooms }] }; // ! temp order (or is it?)
          updatedFloors.splice(newFloorIndex, 0, updatedFloor); // * create new floor with new location
        }
        // * 2️⃣ if changed to another existing floor
        else {
          // * for BOTH 'only' and 'one of many'
          // * add new location to the other existing floor
          updatedFloors[currentFloorIndex].locations.push({ description, imageUrls, restrooms });
          // * 2️⃣-1️⃣ is the only location in the initial floor
          if (isOnlyLocationInInitialFloor) {
            updatedFloors.splice(initialFloorIndex, 1); // * remove initial floor from floors
            // * subtract 1 from order number for floors with initially higher order numbers
            updatedFloors.forEach((floor) => {
              const isFloorOrderHigher = floor.order > initialFloorOrder;
              isFloorOrderHigher && floor.order--;
            });
          }
          // * 2️⃣-2️⃣ is one of many locations in the initial floor
          else {
            updatedFloors[initialFloorIndex].locations.splice(selectedLocationIndex, 1); // * remove location from initial floor
          }
        }
      }
      // * 🅱️ if SAME floorCode
      else {
        updatedFloors[currentFloorIndex].locations[selectedLocationIndex] = { description, imageUrls, restrooms };
      }
      return updatedFloors;
    });
  };

  const onPressDoneLocationModal = (location: any) => {
    const isNewLocation = selectedLocationIndex === -1;
    if (isNewLocation) {
      addNewLocation(location); // * adding a new location
    } else {
      editLocation(location); // * editing a location
    }
    setSelectedFloorCode(location.floorCode); // * set selectedFloorCode
  };

  return (
    <View style={styles.locations_info_wrapper}>
      {hasAddedLocation ? (
        <>
          {hasMultipleFloors && (
            <DraggableFlatList
              keyExtractor={(item, index) => item.floorCode}
              data={floors}
              renderItem={({ item, drag, getIndex, isActive }) => {
                const { floorCode, order, locations } = item;
                const isSelectedFloor = floorCode === selectedFloorCode;
                return (
                  <ScaleDecorator
                  // activeScale={1.05}
                  >
                    <Button
                      text={floorCode}
                      theme={isSelectedFloor ? 'primary' : 'light_gray'}
                      isDisabled={isActive}
                      onPress={() => onPressFloorButton(floorCode)}
                      onLongPress={drag}
                      buttonStyle={styles.floor_button_wrapper}
                    />
                  </ScaleDecorator>
                );
              }}
              // onDragBegin={() => console.log('onDragBegin')}
              // onRelease={() => console.log('onRelease')}
              onDragEnd={({ data }) => onDragEndFloorButton(data)}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontal_scrollable_draggable_floor_buttons_content_wrapper}
              containerStyle={styles.horizontal_scrollable_draggable_floor_buttons_wrapper}
            />
          )}
          <ScrollView
            contentContainerStyle={[
              styles.vertical_scrollable_locations_content_wrapper,
              { paddingTop: hasMultipleFloors ? 0 : 24 },
            ]}
            style={styles.vertical_scrollable_locations_wrapper}
          >
            {selectedFloorLocations.map((location, index: number) => {
              const { description, imageUrls, restrooms } = location;
              const locationImageUrl = imageUrls[0];
              return (
                <LocationItem
                  key={index} // ! PERHAPS locationImageUrl ????? try it
                  description={
                    floors.length === 1 && selectedFloorCode !== 'single_floor'
                      ? `${selectedFloorCode}, ${description}`
                      : description
                  }
                  imageUrl={locationImageUrl}
                  restrooms={restrooms}
                  onPress={() => onPressLocationItem(index)}
                  onPressDelete={() => onPressDeleteLocation(index)}
                />
              );
            })}
          </ScrollView>
        </>
      ) : (
        <View style={styles.no_location_wrapper}>
          <Text>No location added yet!</Text>
        </View>
      )}

      <Button
        text={'Add a new location'}
        iconLeft={'add'}
        // buttonType={'outlined'}
        isFloating
        onPress={onPressAddANewLocation}
        buttonStyle={styles.add_a_floor_button}
      />

      {showLocationModal && (
        <LocationModal
          initialLocation={
            floors[floors.findIndex((floor) => floor.floorCode === selectedFloorCode)]?.locations[selectedLocationIndex]
          }
          initialFloorCode={selectedFloorCode}
          isVisible={showLocationModal}
          onClose={onPressCloseLocationModal}
          onDone={onPressDoneLocationModal}
        />
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  locations_info_wrapper: {
    flex: 1,
    // borderColor: 'blue',
    // borderWidth: 5,
  },

  horizontal_scrollable_draggable_floor_buttons_wrapper: {
    // flex: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  horizontal_scrollable_draggable_floor_buttons_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  floor_button_wrapper: {
    // height: 48, // ! temp commented out
    // width: 48, // ! temp commented out
    marginHorizontal: 4,
    // paddingVertical: 0, // ! temp commented out
    // paddingHorizontal: 0, // ! temp commented out
    // borderRadius: 24,
    // backgroundColor: colors.GRAY_LINE_1,
  },

  vertical_scrollable_locations_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_locations_content_wrapper: {
    paddingBottom: DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON + 42 + 24, // 42 is height of 'add new location' button, 24 is distance between last LocationItem and 'add new location' button
    // paddingBottom: BOTTOM_INSET + TWO_BUTTONS_HEIGHT + DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON + 42 + 24, // 42 is height of 'add new location' button // ! delete if TwoButtons is not "position: 'absolute'"
    // borderColor: 'orange',
    // borderWidth: 5,
  },

  no_location_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON + 42, // 42 is height of 'add new location' button
    // paddingBottom: BOTTOM_INSET + TWO_BUTTONS_HEIGHT + DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON, // ! delete if TwoButtons is not "position: 'absolute'"
    // borderColor: 'purple',
    // borderWidth: 5,
  },

  add_a_floor_button: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON,
    // bottom: BOTTOM_INSET + TWO_BUTTONS_HEIGHT + DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON, // ! delete if TwoButtons is not "position: 'absolute'"
    // borderColor: 'black',
    // borderWidth: 5,
  },
});

export default LocationsInfo;
