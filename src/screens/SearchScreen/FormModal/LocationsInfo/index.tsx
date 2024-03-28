import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { gestureHandlerRootHOC } from 'react-native-gesture-handler'; // * needed for android
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button, Text } from '@atoms';
import { FormLocationItem } from '@molecules';
import { LocationModal } from '@templates';
import { useToggle, useTranslation } from '@hooks';
import { FloorInput, LocationInput } from '@types';

// TODO: work on component
// todo: rename gender_male icon to gender_male_standard
// todo (after MVP): create template (LocationListContent?) that LocationsInfo and FloorModal commonly shares

const DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON = 32; // 64

interface LocationsInfoProps {
  floors: FloorInput[];
  onAddLocation: (floorCode: string, location: LocationInput) => void;
  onDeleteLocation: (floorCode: string, locationIndex: number) => void;
  onEditLocation: (
    initialFloorCode: string,
    currentFloorCode: string,
    locationIndex: number,
    location: LocationInput,
  ) => void;
  onDragEndFloorButton: (updatedFloorsData: FloorInput[]) => void;
}

const LocationsInfo = gestureHandlerRootHOC(
  ({ floors, onAddLocation, onDeleteLocation, onEditLocation, onDragEndFloorButton }: LocationsInfoProps) => {
    const [showLocationModal, toggleLocationModal] = useToggle();
    const { t } = useTranslation();

    const [selectedFloorCode, setSelectedFloorCode] = useState('');
    const [selectedLocationIndex, setSelectedLocationIndex] = useState<number>(-1);

    const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);
    const selectedFloorLocations = selectedFloorIndex === -1 ? [] : floors[selectedFloorIndex].locations;
    const hasAddedLocation = floors.length > 0;
    const hasMultipleFloors = floors.length > 1;

    // * if there's no added location yet, automatically show LocationModal
    // todo: ! commented out for v0.7.0 -> uncomment code below if we decide to make more fields required.
    // useEffect(() => {
    //   !hasAddedLocation && setTimeout(() => toggleLocationModal(), 300);
    // }, []);

    // * if there are already floors/locations added, set the first floor in floors array as the selected floor
    useEffect(() => {
      hasAddedLocation && setSelectedFloorCode(floors[0].floorCode);
    }, [hasAddedLocation]); // or no dependencies

    // * FLOORS-RELATED
    const onPressFloorButton = (floorCode: string) => {
      setSelectedFloorCode(floorCode); // * set selectedFloorCode
    };

    // * LOCATIONS-RELATED
    const onPressLocationItem = (locationIndex: number) => {
      setSelectedLocationIndex(locationIndex); // * set selectedLocationIndex
      toggleLocationModal(); // * show location modal
    };

    const onPressDeleteLocation = (locationIndex: number) => {
      Alert.alert(t('locations_info.delete_button_alert_title'), t('locations_info.delete_button_alert_subtitle'), [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          onPress: () => {
            // todo (later): find a neater way to set selectedFloorCode to the new first floor index after deleting an entire floor (perhaps using useEffect)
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
            onDeleteLocation(selectedFloorCode, locationIndex); // * delete location from floor in floors state
          },
        },
      ]);
    };

    // * LOCATION MODAL-RELATED
    const onPressCloseLocationModal = () => {
      toggleLocationModal(); // * hide location modal
      setSelectedLocationIndex(-1); // * initialize selectedLocationIndex
    };

    const onPressAddANewLocation = () => {
      toggleLocationModal(); // * show location modal
    };

    const onPressDoneLocationModal = (floorCode: string, location: LocationInput) => {
      const isNewLocation = selectedLocationIndex === -1;
      if (isNewLocation) {
        onAddLocation(floorCode, location);
      } else {
        onEditLocation(selectedFloorCode, floorCode, selectedLocationIndex, location); // * editing a location
      }
      setSelectedFloorCode(floorCode); // * set selectedFloorCode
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
                        text={
                          floorCode === 'single_floor'
                            ? t(`floors_full_name.${floorCode}`)
                            : t(`floors_abbreviation.${floorCode}`)
                        }
                        // text={floorCode}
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
                  <FormLocationItem
                    key={index} // ! PERHAPS locationImageUrl ????? try it
                    description={
                      floors.length === 1 && selectedFloorCode !== 'single_floor'
                        ? `${selectedFloorCode}, ${description}`
                        : // ? t(`floors_abbreviation.${selectedFloorCode}`) + ', ' + description
                          description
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
            <Text>{t('locations_info.no_location')}</Text>
          </View>
        )}

        <Button
          text={t('locations_info.add_a_new_location')}
          iconLeft={'add'}
          // buttonType={'outlined'}
          // isFloating // ! delete
          onPress={onPressAddANewLocation}
          buttonStyle={styles.add_a_floor_button}
        />

        {showLocationModal && (
          <LocationModal
            initialLocation={
              floors[floors.findIndex((floor) => floor.floorCode === selectedFloorCode)]?.locations[
                selectedLocationIndex
              ]
            }
            initialFloorCode={selectedFloorCode}
            isVisible={showLocationModal}
            onClose={onPressCloseLocationModal}
            onDone={onPressDoneLocationModal}
          />
        )}
      </View>
    );
  },
);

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
    paddingBottom: DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON + 42 + 24, // 42 is height of 'add new location' button, 24 is distance between last FormLocationItem and 'add new location' button
    // borderColor: 'orange',
    // borderWidth: 5,
  },

  no_location_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON + 42, // 42 is height of 'add new location' button
    // borderColor: 'purple',
    // borderWidth: 5,
  },

  add_a_floor_button: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: DISTANCE_BETWEEN_TWO_BUTTONS_AND_ADD_LOCATION_BUTTON,
    // borderColor: 'black',
    // borderWidth: 5,
  },
});

export default LocationsInfo;
