import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';
import { Button, Label, Text } from '@atoms';
import { BottomButton, LocationItem, TextField } from '@molecules';
import { FullscreenModal } from '@organisms';
import { LocationModal } from '@templates';
import { BOTTOM_INSET, colors, defaultStyles, fontColors, TEMP_COMMON_FLOORS } from '@constants';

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

type FloorModalProps = {
  initialLocations: any[];
  initialFloorCode: string;
  isVisible: boolean;
  onClose: () => void;
  onDone: (floorCode: string, locations: any[]) => void;
};

const FloorModal = ({ initialLocations = [], initialFloorCode = '', isVisible, onClose, onDone }: FloorModalProps) => {
  // * floor-related states
  const [floorCode, setFloorCode] = useState(initialFloorCode); // ! needed for new floors only? aka this is a new floor modal
  const [locations, setLocations] = useState<any[]>(initialLocations);
  const [showFloorTextFields, setShowFloorTextFields] = useState(false); // !
  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState(false); // !

  // * location-related states
  const [selectedLocationIndex, setSelectedLocationIndex] = useState<number>(-1);
  const [showLocationModal, setShowLocationModal] = useState(false);

  // console.log('FloorModal floorCode:', floorCode);
  // console.log('🌸 FloorModal locations:', JSON.stringify(locations, null, 2));
  // console.log('FloorModal floorCode state:', floorCode, JSON.stringify(locations, null, 2));

  const isNewFloor = !initialFloorCode;

  // ! delete if unnecessary to setState on mount
  // const [floorCode, setFloorCode] = useState('');
  // const [locations, setLocations] = useState<any[]>([]);
  // useEffect(() => {
  //   // console.log('🌸 FloorModal initialLocations', JSON.stringify(initialLocations, null, 2));
  //   // console.log('FloorModal useEffect initialFloorCode', initialFloorCode);
  //   if (isNewFloor) return;
  //   // setFloorCode(initialFloorCode);
  //   // setLocations(initialLocations);
  // }, []);

  // * FLOORS-RELATED
  const toggleFloorTextFieldsVisibility = () => {
    setShowFloorTextFields((prevState) => !prevState);
  };

  const onPressTypeFloor = () => {
    toggleFloorTextFieldsVisibility(); // * show floor text fields
  };

  const onPressFloorButton = (selectedFloorCode: string) => {
    setFloorCode(selectedFloorCode);
  };

  const onBlurFloorCodeTextField = () => {
    setShowFloorCodeErrorMessage(!floorCode.length);
  };

  // * LOCATIONS-RELATED
  const toggleLocationModalVisibility = () => {
    setShowLocationModal((prevState) => !prevState);
  };

  // ! not sure if better to just use location index instead of imageUrl as parameter
  const onPressLocationItem = (locationImageUrl: string) => {
    const locationIndex = locations.findIndex((location) => location.imageUrls[0] === locationImageUrl);
    setSelectedLocationIndex(locationIndex);
    toggleLocationModalVisibility(); // * show location modal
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

  const onDragEndLocationItem = (updatedLocations) => {
    setLocations(updatedLocations);
  };

  // * LOCATION MODAL-RELATED
  const onPressAddALocation = () => {
    toggleLocationModalVisibility(); // * show location modal
  };

  const onPressCloseLocationModal = () => {
    toggleLocationModalVisibility(); // * hide location modal
    setSelectedLocationIndex(-1); // * initialize selectedLocationIndex
  };

  const addNewLocation = (location: any) => {
    const { description, imageUrls, restrooms } = location; // _id, floorCode
    const newLocation = {
      description,
      imageUrls,
      restrooms,
    }; // add _id or not?
    setLocations((prevLocations) => [...prevLocations, newLocation]);
  };

  const editLocation = (location: any) => {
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

  const onPressDoneLocationModal = (location: any) => {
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
      headerTitleText={initialFloorCode || 'New Floor'}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <DraggableFlatList
        // extraData={floorCode}
        ListHeaderComponent={
          <>
            {isNewFloor && (
              <View
              // style={{ borderColor: 'red', borderWidth: 1 }}
              >
                <Label
                  text={'Which floor?'}
                  isRequiredField
                  isRedText={showFloorCodeErrorMessage}
                  wrapperStyle={styles.floors_section_label}
                />
                {showFloorCodeErrorMessage && !showFloorTextFields && (
                  <Text style={styles.error_message}>Please select floor</Text>
                )}
                <Text style={styles.floors_section_description_text}>
                  Select 'N/A' if the place only has a single floor
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
                  style={[
                    styles.horizontal_scrollable_floor_buttons_wrapper,
                    { marginBottom: showFloorTextFields ? 0 : 12 },
                  ]}
                >
                  <Button
                    text={'Type floor'}
                    buttonType={'outlined'}
                    onPress={onPressTypeFloor}
                    buttonStyle={{ backgroundColor: showFloorTextFields ? colors.PRIMARY : null }}
                  />
                  <Button
                    text={'N/A'}
                    onPress={() => onPressFloorButton('single_floor')}
                    buttonStyle={[
                      styles.floor_button_wrapper,
                      { backgroundColor: floorCode === 'single_floor' ? colors.PRIMARY : colors.GRAY_LINE_1 },
                    ]}
                  />
                  {TEMP_COMMON_FLOORS.map((commonFloor) => {
                    const { id, tempEngShortName } = commonFloor;
                    const isSelectedFloor = floorCode === id;
                    return (
                      <Button
                        key={id}
                        text={tempEngShortName}
                        onPress={() => onPressFloorButton(id)}
                        buttonStyle={[
                          styles.floor_button_wrapper,
                          { backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1 },
                        ]}
                      />
                    );
                  })}
                </ScrollView>
                {showFloorTextFields && (
                  <TextField
                    labelText={'Floor code'}
                    placeholder={'3F, LL, etc.'}
                    value={floorCode}
                    isRequiredField
                    showErrorMessage={showFloorCodeErrorMessage}
                    errorMessage={'required'}
                    onChangeText={setFloorCode}
                    onBlur={onBlurFloorCodeTextField}
                    wrapperStyle={styles.text_field_wrapper}
                  />
                )}
              </View>
            )}
            <Label text={'Locations'} wrapperStyle={styles.locations_section_label} />
          </>
        }
        keyExtractor={(item) => item.imageUrls[0] || item.description} // * locationImageUrl (if public_restroom, just use description, which is 'single_location')
        data={locations}
        renderItem={({ item, drag, getIndex, isActive }) => {
          const { description, imageUrls, restrooms } = item; // _id
          const locationImageUrl = imageUrls[0];
          return (
            <ScaleDecorator>
              <LocationItem
                description={description}
                imageUrl={locationImageUrl}
                restrooms={restrooms}
                isDisabled={isActive}
                onPress={() => onPressLocationItem(locationImageUrl)}
                onPressDelete={() => onPressDeleteLocation(locationImageUrl)}
                onLongPress={drag}
              />
            </ScaleDecorator>
          );
        }}
        ListEmptyComponent={() => {
          return (
            <Label
              text={'No locations added'}
              textType={'label_large'}
              wrapperStyle={styles.no_locations_label_wrapper}
            />
          );
        }}
        onDragEnd={({ data }) => onDragEndLocationItem(data)}
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        containerStyle={styles.vertical_scrollable_wrapper}
      />

      <Button
        text={'Add a new location'}
        onPress={onPressAddALocation}
        buttonStyle={styles.add_a_new_location_button}
      />

      <BottomButton text={'Done'} isDisabled={!floorCode} onPress={onPressDone} />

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
  vertical_scrollable_wrapper: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'orange',
    // borderWidth: 1,
  },

  floors_section_label: {
    marginHorizontal: 16,
  },
  floors_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    // flexGrow: 0,
    paddingVertical: 12,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 12,
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  floor_button_wrapper: {
    height: 48,
    width: 48,
    marginHorizontal: 4,
    paddingVertical: 0,
    paddingHorizontal: 0,
    // borderRadius: 24,
    // backgroundColor: colors.GRAY_LINE_1,
  },
  text_field_wrapper: {
    marginHorizontal: 16,
    borderColor: 'blue',
    borderWidth: 1,
  },

  locations_section_label: {
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  no_locations_label_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 200,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  add_a_new_location_button: {
    position: 'absolute',
    bottom: BOTTOM_INSET + 51 + 12 + 24, // * bottom inset + button height + marginTop (12) + 24
    alignSelf: 'center',
    ...defaultStyles.shadow_dark,
  },
});

export default FloorModal;
