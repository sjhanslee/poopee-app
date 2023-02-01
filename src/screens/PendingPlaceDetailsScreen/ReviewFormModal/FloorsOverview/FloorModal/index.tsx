import React, { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Icon, IconButton, Label, Text } from '@atoms';
import { TextField } from '@molecules';
import { FullscreenModal } from '@organisms';
import { LocationModal } from '@templates';
import LocationItem from './LocationItem';
import { BOTTOM_INSET, colors, defaultStyles, fontColors, TEMP_COMMON_FLOORS } from '@constants';
import TempDefaultImage from '@images/gray_rectangle.png';

// TODO: work on component

/*
  * PROPS:
  - initialFloorCode (to display headerTitle)
  - initialFloorId (???)
  - initialLocations
  * STATES:
  - locations
  - selectedFloorCode
  - selectedLocationId
  - (FUTURE) floorMapImageUri
  - (FUTURE) floorMapCoordinates
*/

type FloorModalProps = {
  floorInfo: any;
  //
  initialLocations: any[];
  initialFloorCode: string;
  initialFloorId: string;
  setPlace: any;
  isVisible: boolean;
  onClose: () => void;
};

const FloorModal = ({
  floorInfo = {}, // ! delete
  //
  initialLocations = [],
  initialFloorCode = '', // ! delete one
  initialFloorId, // ! delete one
  setPlace,
  isVisible,
  onClose,
}: FloorModalProps) => {
  // console.log('🌸 FloorModal floorInfo', JSON.stringify(floorInfo, null, 2));
  // console.log('🌸 FloorModal initialLocations', JSON.stringify(initialLocations, null, 2));
  // * floor-related states
  const [floorCode, setFloorCode] = useState(''); // ! needed for new floors only? aka this is a new floor modal
  console.log('FloorModal floorCode state:', floorCode);
  const [orderText, setOrderText] = useState(''); // ! delete
  const [locations, setLocations] = useState([]);
  const [showFloorTextFields, setShowFloorTextFields] = useState(false); // !
  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState(false); // !
  const [showOrderErrorMessage, setShowOrderErrorMessage] = useState(false); // !

  // * location-related states
  const [selectedLocationId, setSelectedLocationId] = useState(''); // ! delete?
  const [selectedLocationIndex, setSelectedLocationIndex] = useState<number>(-1);
  const [showLocationModal, setShowLocationModal] = useState(false);

  // console.log('FloorModal floorCode:', floorCode, 'orderText', orderText);
  // console.log('🌸 FloorModal locations:', JSON.stringify(locations, null, 2));

  // const isNewFloor = Object.keys(floorInfo).length === 0; // ! delete one
  const isNewFloor = !initialFloorCode; // ! delete one

  useEffect(() => {
    console.log('FloorModal useEffect initialFloorCode', initialFloorCode);
    if (isNewFloor) return;
    // setFloorCodeAndOrder({ floorCode: floorInfo.floorCode, order: floorInfo.order.toString() });
    // setFloorCode(floorInfo.floorCode);
    setOrderText(floorInfo.order.toString());
    // setLocations(floorInfo.locations);

    setFloorCode(initialFloorCode);
    setLocations(initialLocations);
  }, []);

  // * FLOORS-RELATED
  const toggleFloorTextFieldsVisibility = () => {
    setShowFloorTextFields((prevState) => !prevState);
  };

  const onPressTypeFloor = () => {
    console.log('onPressTypeFloor:');
    toggleFloorTextFieldsVisibility(); // * show floor text fields
  };

  const onPressFloorButton = (selectedFloorCode: string, order: number) => {
    console.log('onPressFloorButton:', selectedFloorCode, order);
    // setFloorCodeAndOrder({ floorCode: selectedFloorCode, order: order.toString() });
    setFloorCode(selectedFloorCode);
    setOrderText(order.toString());
  };

  const onBlurFloorCodeTextField = () => {
    setShowFloorCodeErrorMessage(!floorCode.length ? true : false);
  };

  const onBlurOrderTextField = () => {
    setShowOrderErrorMessage(!orderText.length ? true : false);
  };

  // * LOCATIONS-RELATED
  const toggleLocationModalVisibility = () => {
    setShowLocationModal((prevState) => !prevState);
  };

  const onPressLocationItem = (locationIndex: number) => {
    console.log('onPressLocationItem:', locationIndex);
    setSelectedLocationIndex(locationIndex);
    toggleLocationModalVisibility(); // * show location modal
  };
  // const onPressLocationItem = (locationId: string) => {
  //   console.log('onPressLocationItem:', locationId);
  //   setSelectedLocationId(locationId);
  //   toggleLocationModalVisibility(); // * show location modal
  // };

  const deleteLocationItem = (locationId: string) => {
    console.log('deleteLocationItem:', locationId);
    setLocations((prevLocations) => {
      return prevLocations.filter((location) => location._id !== locationId);
    });
  };

  const onPressDeleteLocation = (locationId: string) => {
    Alert.alert('Delete', 'Are you sure you want to delete this location?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Delete', onPress: () => deleteLocationItem(locationId) },
    ]);
  };

  // * LOCATION MODAL-RELATED
  const onPressAddALocation = () => {
    toggleLocationModalVisibility(); // * show location modal
  };

  const onPressCloseLocationModal = () => {
    // todo: add alert checking if location length changed or if length is the same, if any of the location info changed
    toggleLocationModalVisibility(); // * hide location modal
    // setSelectedLocationId(''); // * initialize selectedLocationId
    setSelectedLocationIndex(-1); // * initialize selectedLocationIndex
  };

  const addNewLocation = (location: any) => {
    console.log('FloorModal addNewLocation:');
    const { floorCode, description, images, restrooms } = location; // _id, imageUrls
    const newLocation = { description, images, restrooms }; // add _id, imageUrls or not?
    setLocations((prevLocations) => [...prevLocations, newLocation]);
  };

  const editLocation = (location: any) => {
    console.log('FloorModal editLocation:');
    const { floorCode, description, images, restrooms } = location; // _id, imageUrls
    setLocations((prevLocations) => {
      const updatedLocations = [...prevLocations];
      updatedLocations[selectedLocationIndex] = {
        ...prevLocations[selectedLocationIndex], // ! fix red line
        description,
        images,
        restrooms,
      };
      return updatedLocations;
    });
  };

  const onPressDoneLocationModal = (location: any) => {
    const isNewLocation = selectedLocationIndex === -1;
    console.log('FloorModal onPressDoneLocationModal: isNewLocation', isNewLocation, JSON.stringify(location, null, 2));
    if (isNewLocation) {
      addNewLocation(location); // * adding a new location
    } else {
      editLocation(location); // * editing a location
    }
  };

  // * FLOOR MODAL-RELATED
  // todo
  const onPressDone = () => {
    console.log('onPressDone: NEED TO WORK ON THIS');
    // * update place state in ReviewFormModal
    // setPlace((prevInfo) => {
    //   const updatedInfo = { ...prevInfo };
    //   updatedInfo.floors.push({
    //     floorCode: 'fake_floor_code',
    //     order: 4444,
    //     locations: [],
    //   });
    //   return updatedInfo;
    // });
    setPlace((prevInfo) => {
      const floorIndex = prevInfo.floors.findIndex((floor) => floor.floorCode === floorCode); // ! this might not be accurate until Josh changes the floors order to descending order
      const isAlreadyAddedFloor = floorIndex !== -1;
      // * if new floor modal but already added the floor (에러처리 땜에 추가함)
      if (isNewFloor && isAlreadyAddedFloor) {
        // todo: need to alert user if the floor has been added already instead of firing setPlace
        console.log('❌ isNewFloor && isAlreadyAddedFloor:');
        return prevInfo; // do nothing
      }
      // * if new floor modal
      if (isNewFloor) {
        console.log('❌ isNewFloor');
        const newFloor = {
          // _id: '',
          floorCode: floorCode,
          order: Number(orderText), // * converting from string to number form
          // floorMapImageUrl: '', // * not in MVP
          locations: [],
        };
        const updatedFloors = [...prevInfo.floors, newFloor];
        // updatedFloors.sort((a, b) => b.order - a.order);
        return { ...prevInfo, floors: updatedFloors };
      }
      // * is editing floor
      // todo: need to handle situations where user edits a floor and changes the floorCode to a new one (floorIndex === -1)
      const floorIdx = prevInfo.floors.findIndex((floor) => floor._id === floorInfo._id);
      console.log('❌ isEditing floor floorIdx', floorIdx);
      const updatedFloor = {
        // _id: '',
        floorCode: floorCode,
        order: Number(orderText), // * converting from string to number form
        // floorMapImageUrl: '', // * not in MVP
        locations: [],
      };
      const updatedFloors = [...prevInfo.floors];
      updatedFloors[floorIdx] = updatedFloor;
      // updatedFloors.sort((a, b) => b.order - a.order);
      return { ...prevInfo, floors: updatedFloors };
      // todo: figure out why code below doesn't change state at all
      // const updatedInfo = { ...prevInfo };
      // console.log('updatedInfo.floors:', JSON.stringify(updatedInfo.floors, null, 2));
      // const updatedFloor = {
      //   // _id: '',
      //   floorCode: floorCode,
      //   order: Number(orderText), // * converting from string to number form
      //   // floorMapImageUrl: '', // * not in MVP
      //   locations: [],
      // };
      // updatedInfo.floors[floorIdx] = updatedFloor;
      // console.log('updatedInfo.floors:', JSON.stringify(updatedInfo.floors, null, 2));
      // return updatedInfo;
    });

    onClose(); // hide floor modal
  };

  return (
    <FullscreenModal
      // headerTitleText={floorInfo.floorCode || 'New Floor'}
      headerTitleText={initialFloorCode || 'New Floor'}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {isNewFloor && (
          <View
            style={
              {
                // borderColor: 'red',
                // borderWidth: 1,
              }
            }
          >
            <Label
              text={'Which floor?'}
              isRequiredField
              isRedText={showFloorCodeErrorMessage || showOrderErrorMessage}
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
                onPress={() => onPressFloorButton('single_floor', 0)}
                buttonStyle={[
                  styles.floor_button_wrapper,
                  { backgroundColor: floorCode === 'single_floor' ? colors.PRIMARY : colors.GRAY_LINE_1 },
                ]}
              />
              {TEMP_COMMON_FLOORS.map((commonFloor) => {
                const { id, tempEngShortName, order } = commonFloor;
                const isSelectedFloor = floorCode === id;
                return (
                  <Button
                    key={id}
                    text={tempEngShortName}
                    onPress={() => onPressFloorButton(id, order)}
                    buttonStyle={[
                      styles.floor_button_wrapper,
                      { backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1 },
                    ]}
                  />
                );
              })}
            </ScrollView>
            {showFloorTextFields && (
              <View style={styles.text_fields_wrapper}>
                <TextField
                  labelText={'Floor code'}
                  placeholder={'3F, LL, etc.'}
                  value={floorCode}
                  isRequiredField
                  showErrorMessage={showFloorCodeErrorMessage}
                  errorMessage={'required'}
                  // onChangeText={(text) => {
                  //   setFloorCodeAndOrder((prevInfo) => ({ ...prevInfo, floorCode: text }));
                  // }}
                  onChangeText={setFloorCode}
                  onBlur={onBlurFloorCodeTextField}
                  wrapperStyle={styles.text_field_wrapper}
                />
                <TextField
                  labelText={'Order'}
                  placeholder={'1, 2, 3...'}
                  value={orderText}
                  isRequiredField
                  showErrorMessage={showOrderErrorMessage}
                  errorMessage={'required'}
                  // onChangeText={(text) => {
                  //   setFloorCodeAndOrder((prevInfo) => ({ ...prevInfo, order: text }));
                  // }}
                  onChangeText={setOrderText}
                  onBlur={onBlurOrderTextField}
                  keyboardType={'numeric'}
                  wrapperStyle={styles.text_field_wrapper}
                />
              </View>
            )}
          </View>
        )}
        <Label text={'Locations'} wrapperStyle={styles.locations_section_label} />
        {locations.length > 0 ? (
          locations.map((location, index) => {
            // todo: fix this entire mapping region (imageUrls vs images, _id vs index)
            const { _id, description, imageUrls, images, restrooms } = location;
            // const locationImageUri = imageUrls[0]; // ! this is the original
            // const locationImageUri = imageUrls[0] || images[0]?.uri; // ! fix after only needing imageUrls
            return (
              <LocationItem
                // key={_id} // ! new locations created during submissions review stage don't have _id's
                key={index}
                description={description}
                // imageUri={locationImageUri}
                // imageUri={images[0]?.uri || ''}
                imageUri={'temp'}
                restrooms={restrooms}
                // onPress={() => onPressLocationItem(_id)} // ! new locations created during submissions review stage don't have _id's
                // onPressDelete={() => onPressDeleteLocation(_id)} // ! new locations created during submissions review stage don't have _id's
                onPress={() => onPressLocationItem(index)}
                onPressDelete={() => onPressDeleteLocation(_id)}
              />
            );
          })
        ) : (
          <Label
            text={'No locations added'}
            textType={'label_large'}
            wrapperStyle={styles.no_locations_label_wrapper}
          />
        )}
      </ScrollView>

      <Button
        text={'Add a new location'}
        onPress={onPressAddALocation}
        buttonStyle={styles.add_a_new_location_button}
      />
      <View style={styles.done_button_wrapper}>
        <Button
          text={'Done (NEED TO WORK ON THIS)'}
          buttonShapeType={'rounded_corners'}
          isDisabled={!(floorCode && orderText)}
          onPress={onPressDone}
          buttonStyle={styles.done_button}
        />
      </View>

      {showLocationModal && (
        <LocationModal
          initialLocation={locations[selectedLocationIndex]}
          initialFloorCode={floorCode} // ! not sure about this prop
          isVisible={showLocationModal}
          onClose={onPressCloseLocationModal}
          onDone={onPressDoneLocationModal}
        />
      )}
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'orange',
    // borderWidth: 5,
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
  text_fields_wrapper: {
    flexDirection: 'row',
    marginLeft: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  text_field_wrapper: {
    flex: 1,
    marginRight: 16,
    marginLeft: 0,
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  locations_section_label: {
    marginHorizontal: 16,
    marginBottom: 12,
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
  done_button_wrapper: {
    backgroundColor: colors.BACKGROUND,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
  },
  done_button: {
    marginTop: 12,
    marginBottom: BOTTOM_INSET,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
});

export default FloorModal;
