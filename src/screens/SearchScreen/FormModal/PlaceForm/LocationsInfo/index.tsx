import React, { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button, Icon, IconButton, Text } from '@components';
import LocationModal from './LocationModal';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';
import TempDefaultImage from '@icons/temp/gray_square.png';

// TODO: work on component
// todo: rename gender_male icon to gender_male_standard

const DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON = 32; // 64
const TWO_BUTTONS_HEIGHT = 51;

type LocationsInfoProps = {
  floors: any;
  setFloors: any;
};

const LocationsInfo = ({ floors, setFloors }: LocationsInfoProps) => {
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

  const onPressDeleteLocationItem = (locationIndex: number) => {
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
    const { floorCode, description, images, restrooms } = location;
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
      const isNewFloor = floorIndex === -1;
      if (isNewFloor) {
        updatedFloors.push({ floorCode, order: prevFloors.length, locations: [{ description, images, restrooms }] }); // * if new floor
      } else {
        updatedFloors[floorIndex].locations.push({ description, images, restrooms }); // * if previously added floor
      }
      return updatedFloors;
    });
  };

  // ! replaced initialFloorCode with selectedFloorCode, locationIndex with selectedLocationIndex
  const editLocation = (location: any) => {
    const { floorCode, description, images, restrooms } = location;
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
          const updatedFloor = { floorCode, order: newFloorIndex, locations: [{ description, images, restrooms }] }; // ! temp order (or is it?)
          updatedFloors.splice(newFloorIndex, 0, updatedFloor); // * create new floor with new location
        }
        // * 2️⃣ if changed to another existing floor
        else {
          // * for BOTH 'only' and 'one of many'
          // * add new location to the other existing floor
          updatedFloors[currentFloorIndex].locations.push({ description, images, restrooms });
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
        updatedFloors[currentFloorIndex].locations[selectedLocationIndex] = { description, images, restrooms };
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

  // todo: fetch restroomFeatures via GraphQL (this is unnecessary code)
  // * get a list of icons related to gender and feature (male_standard, male_accessible, male_baby_changing_station, etc.)
  const getLocationFeatureIcons = (restrooms: any) => {
    const icons: string[] = [];
    restrooms.forEach((restroom) => {
      const { gender, type, urinal, toilet } = restroom;
      const isPrivateRestroom = type === 'private';
      const isNewGender = !icons.includes(`${gender}_standard`);

      // for private restroom
      if (isPrivateRestroom) {
        const hasStandardFixtures = urinal.hasStandardUrinal || toilet.hasStandardToilet;
        if (isNewGender && hasStandardFixtures) {
          icons.push(`${gender}_standard`);
        }
        const hasAccessibleFixtures = toilet.hasAccessibleToilet;
        if (hasAccessibleFixtures && !icons.includes(`${gender}_accessible`)) {
          icons.push(`${gender}_accessible`);
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          icons.push(`${gender}_standard`);
        }
        // todo: add baby changing station-related code
      }
      // for shared restroom
      else {
        const hasStandardFixtures = urinal.standardCount > 0 || toilet.standardCount > 0;
        if (isNewGender && hasStandardFixtures) {
          icons.push(`${gender}_standard`);
        }
        const hasAccessibleFixtures = toilet.accessibleCount > 0;
        if (hasAccessibleFixtures && !icons.includes(`${gender}_accessible`)) {
          icons.push(`${gender}_accessible`);
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          icons.push(`${gender}_standard`);
        }
        // todo: add baby changing station-related code
      }
    });
    // console.log('icons:', icons);
    return icons;
  };

  return (
    <View style={styles.locations_info_wrapper}>
      {hasAddedLocation ? (
        <>
          {hasMultipleFloors && (
            <DraggableFlatList
              horizontal
              showsHorizontalScrollIndicator={false}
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
                      isDisabled={isActive}
                      onPress={() => onPressFloorButton(floorCode)}
                      onLongPress={drag}
                      buttonStyle={[
                        styles.floor_button_wrapper,
                        { backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1 },
                      ]}
                    />
                  </ScaleDecorator>
                );
              }}
              // onDragBegin={() => console.log('onDragBegin')}
              // onRelease={() => console.log('onRelease')}
              onDragEnd={({ data }) => onDragEndFloorButton(data)}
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
              const { description, images, restrooms } = location;
              const imageUri = images.length > 0 ? images[0].uri : '';
              return (
                <Pressable key={index} onPress={() => onPressLocationItem(index)} style={styles.location_item_wrapper}>
                  <Image
                    // source={imageUri ? { uri: imageUri } : TempDefaultImage}
                    source={{ uri: imageUri }}
                    defaultSource={TempDefaultImage}
                    style={styles.location_image}
                  />
                  <View style={styles.description_and_restroom_features_wrapper}>
                    <Text numberOfLines={2} style={styles.description_text}>
                      {floors.length === 1 && selectedFloorCode !== 'single_floor' && `${selectedFloorCode}, `}
                      {description}
                    </Text>
                    <IconButton
                      icon={'clear'}
                      buttonType={'text'}
                      onPress={() => onPressDeleteLocationItem(index)}
                      buttonStyle={styles.clear_button}
                    />
                    <View style={styles.feature_icons_wrapper}>
                      {getLocationFeatureIcons(restrooms).map((icon, index, array) => {
                        const gender = icon.split('_')[0];
                        const featureType = icon.split('_')[1]; // 'standard' || 'accessible' || 'baby_changing_station'
                        const iconName = featureType === 'standard' ? gender : icon; // todo: just rename gender_male icon to gender_male_standard and I won't need this code anymore
                        const prevIcon = array[index - 1];
                        const isFirstIcon = index === 0;
                        const isNewGender = gender !== prevIcon?.split('_')[0];
                        return (
                          <Icon
                            key={icon}
                            icon={`gender_${iconName}_min_width`}
                            isSquare={false}
                            iconStyle={[styles.gender_icon, !isFirstIcon && isNewGender && styles.new_gender_icon]}
                          />
                        );
                      })}
                    </View>
                  </View>
                </Pressable>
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
          showFloorSection
        />
      )}
    </View>
  );
};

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
    paddingBottom: BOTTOM_INSET + TWO_BUTTONS_HEIGHT + DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON + 42 + 24, // 42 is height of 'add new location' button
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  location_item_wrapper: {
    flexDirection: 'row',
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  location_image: {
    height: 130,
    width: 130,
  },
  description_and_restroom_features_wrapper: {
    flex: 1,
    padding: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  description_text: {
    // flex: 1,
    marginRight: 36, // (IconButton width: 48 + right: 4) - padding: 16
    marginBottom: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  clear_button: {
    position: 'absolute',
    top: 4,
    right: 4,
    // borderColor: 'blue',
    // borderWidth: 1,
    zIndex: 1,
  },
  feature_icons_wrapper: {
    flexDirection: 'row',
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  gender_icon: {
    marginRight: 4,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  new_gender_icon: {
    marginLeft: 4,
  },

  no_location_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: BOTTOM_INSET + TWO_BUTTONS_HEIGHT + DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON,
  },

  add_a_floor_button: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: BOTTOM_INSET + TWO_BUTTONS_HEIGHT + DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON,
    ...defaultStyles.shadow_dark,
  },
});

export default LocationsInfo;
