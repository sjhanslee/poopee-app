import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { BottomButton, Button, FullscreenModal, ImageInput, Label, Text, TextField } from '@components';
import Restroom2Item from './Restroom2Item';
import RestroomModal from './RestroomModal';
import { colors, fontColors, TEMP_COMMON_FLOORS, TEMP_RESTROOMS } from '@constants';

// todo: fix modal within a modal warning sign (red underline)

type Location2ModalProps = {
  initialLocation: any;
  initialFloorCode: string;
  locationIndex: number;
  setSelectedFloorCode: any;
  setFloors: any;
  isVisible: boolean;
  onClose: () => void;
};

const Location2Modal = ({
  initialLocation = {},
  initialFloorCode,
  locationIndex,
  setSelectedFloorCode,
  setFloors,
  isVisible,
  onClose,
}: Location2ModalProps) => {
  const [location, setLocation] = useState({
    floorCode: '',
    // floorOrder: 0, // ! not sure if I should use this
    description: '',
    images: [], // [{ uri: '', type: '', name: '' }]
  });
  const [restrooms, setRestrooms] = useState([]);
  const [selectedRestroomIndex, setSelectedRestroomIndex] = useState(-1);
  const [showFloorTextField, setShowFloorTextField] = useState(false);
  const [showRestroomModal, setShowRestroomModal] = useState(false);
  const [showLocationPhotoErrorMessage, setShowLocationPhotoErrorMessage] = useState(false);
  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState(false);
  const [showLocationDescriptionErrorMessage, setShowLocationDescriptionErrorMessage] = useState(false);
  const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);
  // console.log('🔥 Location2Modal: location', JSON.stringify(location, null, 2));
  // console.log('🔥 Location2Modal: restrooms', JSON.stringify(restrooms, null, 2));

  const hasNotAddedRestroom = restrooms.length === 0;
  const isNewLocation = Object.keys(initialLocation).length === 0;
  const isButtonDisabled = !location.floorCode || !location.description || !location.images.length || !restrooms.length;

  // * if previously added location, set local states (floorCode, description, images) on mount
  useEffect(() => {
    if (!isNewLocation) {
      setLocation({
        floorCode: initialFloorCode,
        description: initialLocation.description,
        images: initialLocation.images,
      });
      setRestrooms(initialLocation.restrooms);
    }
  }, []);

  // * LOCATION IMAGE
  const addImage = (imageFile: any) => {
    setLocation((prevInfo) => ({ ...prevInfo, images: [imageFile] })); // imageFile
  };

  // todo: disable deleting image if image is required
  const deleteImage = () => {
    setLocation((prevInfo) => ({ ...prevInfo, images: [] })); // imageFile: { uri: '', type: '', name: '' }
  };

  // todo: find a way to get rid of prevImageUri param?
  const replaceImage = (prevImageUri: string, newImageFile: any) => {
    setLocation((prevInfo) => ({ ...prevInfo, images: [newImageFile] })); // imageFile: newImageFile
  };

  const onAddImage = (imageFile: any) => {
    addImage(imageFile);
    showLocationPhotoErrorMessage && setShowLocationPhotoErrorMessage(false);
  };

  const onDeleteImage = () => {
    deleteImage();
    setShowLocationPhotoErrorMessage(true);
  };

  // todo: find a way to get rid of prevImageUri param?
  const onReplaceImage = (prevImageUri: string, newImageFile: any) => {
    replaceImage(prevImageUri, newImageFile);
    showLocationPhotoErrorMessage && setShowLocationPhotoErrorMessage(false);
  };

  // * LOCATION FLOOR
  const toggleFloorTextFieldVisibility = () => {
    setShowFloorTextField((prevState) => !prevState);
  };

  const onBlurFloorTextField = () => {
    setShowFloorCodeErrorMessage(!location.floorCode.length);
  };

  const onPressTypeFloor = () => {
    setLocation((prevInfo) => ({ ...prevInfo, floorCode: '' })); // ! not sure why I did this // updatedInfo.floorOrder = showFloorTextField ? 0 : 10;
    toggleFloorTextFieldVisibility(); // * toggle floor text field visibility
  };

  // const onPressFloorButton = (floorCode: string, order: number) => {
  const onPressFloorButton = (floorCode: string) => {
    let isSelectedFloor;
    setLocation((prevInfo) => {
      isSelectedFloor = prevInfo.floorCode === floorCode;
      return { ...prevInfo, floorCode: isSelectedFloor ? '' : floorCode }; // floorOrder: isSelectedFloor ? 0 : order;
    });
    setShowFloorCodeErrorMessage(isSelectedFloor); // * show floor code error message if floor is deselected
    showFloorTextField && toggleFloorTextFieldVisibility(); // * hide floor text field if currently shown
  };

  // * LOCATION DESCRIPTION
  const onBlurLocationDescription = () => {
    setShowLocationDescriptionErrorMessage(!location.description.length);
  };

  // * LOCATION RESTROOMS
  // * selecting restroom
  const addRestroom = (gender: string, restroomType: string) => {
    // * update restrooms state
    setRestrooms((prevRestrooms) => {
      const updatedRestrooms = [...prevRestrooms];
      const isPrivateRestroom = restroomType === 'private';
      // console.log('isPrivateRestroom:', isPrivateRestroom);
      const newRestroom = isPrivateRestroom
        ? {
            gender: gender,
            type: restroomType,
            images: [],
            roomCount: 0,
            // general: {},
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            // sink: { hasFaucet: false },
          }
        : {
            gender: gender,
            type: restroomType,
            images: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
      updatedRestrooms.push(newRestroom);
      return updatedRestrooms;
    });
  };

  // * deselecting restroom
  const removeRestroom = (restroomIndex: number) => {
    // * update restrooms state
    setRestrooms((prevRestrooms) => {
      const updatedRestrooms = [...prevRestrooms];
      updatedRestrooms.splice(restroomIndex, 1); // splice(start, deleteCount)
      return updatedRestrooms;
    });
  };

  const onPressRestroomItem = (gender: string, restroomType: string, restroomIndex: number) => {
    const isDeselecting = restroomIndex !== -1;
    if (isDeselecting) {
      const restroom = restrooms[restroomIndex];
      const isSharedRestroom = restroomType === 'shared';
      const { images, urinal, toilet } = restroom;
      const noImage = images.length === 0;
      const noUrinalInfo = isSharedRestroom
        ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
        : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
      const noToiletInfo = isSharedRestroom
        ? toilet.standardCount === 0 && toilet.accessibleCount === 0
        : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
      const noInfo = noImage && noUrinalInfo && noToiletInfo;
      noInfo
        ? removeRestroom(restroomIndex)
        : Alert.alert('Deselect', 'Are you sure you want to deselect this restroom?', [
            { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
            { text: 'Deselect', onPress: () => removeRestroom(restroomIndex) },
          ]);
    } else {
      addRestroom(gender, restroomType);
    }
  };

  const onPressAddEditRestroomInfo = (restroomIndex: number) => {
    setSelectedRestroomIndex(restroomIndex); // * set selectedRestroomIndex
    toggleRestroomModalVisibility(); // * show restroom modal
  };

  // * CLOSE RESTROOM MODAL
  const toggleRestroomModalVisibility = () => {
    setShowRestroomModal((prevState) => !prevState);
  };

  const onPressCloseRestroomModal = () => {
    toggleRestroomModalVisibility(); // * hide restroom modal
  };

  // * CLOSE LOCATION MODAL
  const onPressClose = () => {
    let showAlert: boolean;
    const { floorCode, description, images } = location;
    // * for a new location
    if (isNewLocation) {
      showAlert = floorCode.length > 0 || description.length > 0 || images.length > 0 || restrooms.length > 0;
    }
    // * for a location being editted
    else {
      const changedFloorCode = floorCode !== initialFloorCode;
      const changedDescription = description !== initialLocation.description;
      const changedImage = images[0]?.uri !== initialLocation.images[0].uri;
      const changedRestrooms =
        initialLocation.restrooms.length !== restrooms.length ||
        initialLocation.restrooms.some((savedRestroom, index) => {
          const { gender, type } = savedRestroom; // general, sink
          const restroomIndex = restrooms.findIndex((restroom) => restroom.gender === gender && restroom.type === type);
          const isDifferent = JSON.stringify(savedRestroom) !== JSON.stringify(restrooms[restroomIndex]);
          return isDifferent;
        });
      showAlert = changedFloorCode || changedDescription || changedImage || changedRestrooms;
    }
    showAlert // * if info has been added/editted, alert user
      ? Alert.alert(
          'Discard unsaved changes?',
          "If you proceed, you will lose all the changes you've made. This cannot be undone.",
          [
            { text: 'Keep editing', onPress: () => console.log('Keep editing Pressed'), style: 'cancel' },
            { text: 'Lose changes', onPress: onClose }, // * close location modal
          ],
        )
      : onClose(); // * if no info has been added/editted, close modal
  };

  // * ON DONE
  const addNewLocation = () => {
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === location.floorCode);
      const isNewFloor = floorIndex === -1;
      isNewFloor // * if new floor
        ? updatedFloors.push({
            floorCode: location.floorCode,
            order: prevFloors.length,
            locations: [
              {
                description: location.description,
                images: location.images,
                restrooms: restrooms,
              },
            ],
          })
        : // * if previously added floor
          updatedFloors[floorIndex].locations.push({
            description: location.description,
            images: location.images,
            restrooms: restrooms,
          });
      return updatedFloors;
    });
  };

  const editLocation = () => {
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const currentFloorIndex = prevFloors.findIndex((floor) => floor.floorCode === location.floorCode);
      const initialFloorIndex = prevFloors.findIndex((floor) => floor.floorCode === initialFloorCode);
      const initialFloor = prevFloors[initialFloorIndex]; // const initialFloor = updatedFloors[initialFloorIndex];
      const initialFloorOrder = initialFloor.order;
      const initialFloorLocationCount = initialFloor.locations.length;
      const isOnlyLocationInInitialFloor = initialFloorLocationCount === 1;
      const changedFloorCode = initialFloorCode.length > 0 && initialFloorCode !== location.floorCode;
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
            updatedFloors[initialFloorIndex].locations.splice(locationIndex, 1); // * remove location from initial floor
          }
          // * for BOTH 'only' and 'one of many'
          const newFloorIndex = isOnlyLocationInInitialFloor ? prevFloors.length - 1 : prevFloors.length; // - 1 since initial floor object is being moved aka deleted first
          const updatedFloor = {
            floorCode: location.floorCode,
            order: newFloorIndex, // ! temp
            locations: [
              {
                description: location.description,
                images: location.images,
                restrooms: restrooms,
              },
            ],
          };
          updatedFloors.splice(newFloorIndex, 0, updatedFloor); // * create new floor with new location
        }
        // * 2️⃣ if changed to another existing floor
        else {
          // * for BOTH 'only' and 'one of many'
          // * add new location to the other existing floor
          updatedFloors[currentFloorIndex].locations.push({
            description: location.description,
            images: location.images,
            restrooms: restrooms,
          });
          // * 2️⃣-1️⃣ is the only location in the initial floor
          if (isOnlyLocationInInitialFloor) {
            updatedFloors.splice(initialFloorIndex, 1); // * remove initial floor from floors
            updatedFloors.forEach((floor) => {
              const isFloorOrderHigher = floor.order > initialFloorOrder;
              isFloorOrderHigher && floor.order--;
            });
          }
          // * 2️⃣-2️⃣ is one of many locations in the initial floor
          else {
            updatedFloors[initialFloorIndex].locations.splice(locationIndex, 1); // * remove location from initial floor
          }
        }
      }
      // * 🅱️ if SAME floorCode
      else {
        updatedFloors[currentFloorIndex].locations[locationIndex] = {
          description: location.description,
          images: location.images,
          restrooms: restrooms,
        };
      }
      return updatedFloors;
    });
  };

  const onPressDone = () => {
    isNewLocation
      ? addNewLocation() // * adding a new location
      : editLocation(); // * editing a location
    setSelectedFloorCode(location.floorCode); // * set selectedFloorCode in Locations2Info
    onClose(); // * close location modal
  };

  const onPressDoneDisabled = () => {
    // * if disabled button is pressed
    !location.images[0]?.uri && setShowLocationPhotoErrorMessage(true);
    !location.floorCode && setShowFloorCodeErrorMessage(true);
    !location.description && setShowLocationDescriptionErrorMessage(true);
    hasNotAddedRestroom && setShowRestroomsErrorMessage(true);
  };

  return (
    <FullscreenModal
      headerTitleText={'Location Info'}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <View style={styles.photos_section_wrapper}>
          <Label text={'Location photo'} isRequiredField isRedText={showLocationPhotoErrorMessage} />
          {showLocationPhotoErrorMessage && (
            <Text style={[styles.error_message, { marginHorizontal: 0 }]}>Please add a photo (temp text)</Text>
          )}
          <Text style={styles.photos_section_description_text}>Upload a photo of the restroom location</Text>
          <ImageInput
            // imageUri={location.images[0]?.uri || ''}
            imageUri={location.images[0]?.uri}
            onAddImages={onAddImage}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
          />
        </View>

        <Label
          text={'What floor is it on?'}
          isRequiredField
          isRedText={showFloorCodeErrorMessage}
          wrapperStyle={{ marginHorizontal: 16 }}
        />
        {showFloorCodeErrorMessage && !showFloorTextField && (
          <Text style={styles.error_message}>Please enter what floor the restroom is on</Text>
        )}
        <Text style={styles.floors_section_description_text}>Select 'N/A' if the place only has a single floor</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
          style={[styles.horizontal_scrollable_floor_buttons_wrapper, { marginBottom: showFloorTextField ? 0 : 12 }]}
        >
          <Button
            text={'Type floor'}
            buttonType={'outlined'}
            onPress={onPressTypeFloor}
            buttonStyle={{ backgroundColor: showFloorTextField ? colors.PRIMARY : null }}
          />
          <Button
            text={'N/A'}
            onPress={() => onPressFloorButton('single_floor')} // 'single_floor', 10
            buttonStyle={[
              styles.floor_button_wrapper,
              { backgroundColor: location.floorCode === 'single_floor' ? colors.PRIMARY : colors.GRAY_LINE_1 },
            ]}
          />
          {TEMP_COMMON_FLOORS.map((floor) => {
            const { id, tempEngShortName, order } = floor;
            const isSelectedFloor = location.floorCode === id;
            // console.log('isSelectedFloor:', id, isSelectedFloor);
            return (
              <Button
                key={id}
                text={tempEngShortName}
                onPress={() => onPressFloorButton(id)} // (id, order)
                buttonStyle={[
                  styles.floor_button_wrapper,
                  { backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1 },
                ]}
              />
            );
          })}
        </ScrollView>

        {showFloorTextField && (
          <TextField
            placeholder={'e.g. LL, Lower Level, etc.'}
            value={location.floorCode}
            isRequiredField
            showErrorMessage={showFloorCodeErrorMessage}
            errorMessage={'Please enter what floor the restroom is on'}
            onChangeText={(text) => setLocation((prevInfo) => ({ ...prevInfo, floorCode: text }))}
            onBlur={onBlurFloorTextField}
          />
        )}

        <TextField
          labelText={'Where is it located?'}
          placeholder={'e.g. near the booths, in the back, etc.'}
          value={location.description}
          isRequiredField
          showErrorMessage={showLocationDescriptionErrorMessage}
          errorMessage={'Please describe where the restroom is located'}
          onChangeText={(text) => setLocation((prevInfo) => ({ ...prevInfo, description: text }))}
          onBlur={onBlurLocationDescription}
        />

        <Label
          text={'Restrooms'}
          isRequiredField
          isRedText={showRestroomsErrorMessage}
          wrapperStyle={styles.restrooms_label_wrapper}
        />
        {showRestroomsErrorMessage && <Text style={styles.error_message}>Please add restrooms (temp text)</Text>}
        <View style={styles.restroom_items_wrapper}>
          {TEMP_RESTROOMS.map((tempRestroom) => {
            const { gender, type } = tempRestroom;
            const restroomIndex = restrooms.findIndex(
              (restroom) => `${restroom.gender}_${restroom.type}` === `${gender}_${type}`,
            );
            // console.log('👿 Location2Modal restroomIndex:', restroomIndex);
            const restroom = restroomIndex === -1 ? {} : restrooms[restroomIndex];
            // console.log('👿 Location2Modal restroom:', JSON.stringify(restroom, null, 2));
            // const restroomInfo = restroomsInfo[`${gender}_${type}`]; // ! delete
            return (
              <Restroom2Item
                key={`${gender}${type}`}
                gender={gender}
                type={type}
                isSelected={Object.keys(restroom).length > 0}
                imageCount={restroom?.images?.length}
                roomCount={restroom?.roomCount}
                // * urinal
                urinalStandardCount={restroom?.urinal?.standardCount}
                hasUrinalStandard={restroom?.urinal?.standardCount > 0 || restroom?.urinal?.hasStandardUrinal}
                hasUrinalTrough={restroom?.urinal?.hasTroughUrinal}
                // * toilet
                toiletStandardCount={restroom?.toilet?.standardCount}
                hasToiletStandard={restroom?.toilet?.standardCount > 0 || restroom?.toilet?.hasStandardToilet}
                toiletAccessibleCount={restroom?.toilet?.accessibleCount}
                hasToiletAccessible={restroom?.toilet?.accessibleCount > 0 || restroom?.toilet?.hasAccessibleToilet}
                onPress={() => onPressRestroomItem(gender, type, restroomIndex)}
                // onPressAddEditInfo={() => onPressAddEditRestroomInfo(gender, type)}
                onPressAddEditInfo={() => onPressAddEditRestroomInfo(restroomIndex)}
              />
            );
          })}
        </View>
      </ScrollView>
      <BottomButton
        text={'Done'}
        // isDisabled={isButtonDisabled}
        onPress={isButtonDisabled ? onPressDoneDisabled : onPressDone}
        textStyle={isButtonDisabled && styles.done_button_text_disabled}
        buttonStyle={isButtonDisabled && styles.done_button_disabled}
      />

      {showRestroomModal && (
        <RestroomModal
          restroomIndex={selectedRestroomIndex}
          initialRestroom={restrooms[selectedRestroomIndex]}
          setRestrooms={setRestrooms}
          isVisible={showRestroomModal}
          onClose={onPressCloseRestroomModal}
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

  photos_section_wrapper: {
    marginHorizontal: 16,
    marginBottom: 24,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  photos_section_description_text: {
    marginTop: 8,
    marginBottom: 12,
  },

  floors_section_description_text: {
    marginTop: 8,
    marginHorizontal: 16,
  },
  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 12,
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    // flexGrow: 0,
    paddingVertical: 12,
    // borderColor: 'red',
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

  restrooms_label_wrapper: {
    marginHorizontal: 16,
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },
  restroom_items_wrapper: {
    marginTop: 12,
  },

  done_button_disabled: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  done_button_text_disabled: {
    color: fontColors.LIGHT_GRAY,
  },
});

export default Location2Modal;
