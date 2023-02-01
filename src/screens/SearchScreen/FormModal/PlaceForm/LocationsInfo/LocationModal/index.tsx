import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label, Text } from '@atoms';
import { BottomButton, TextField } from '@molecules';
import { FullscreenModal } from '@organisms';
import RestroomItem from './RestroomItem';
import RestroomModal from './RestroomModal';
import { colors, fontColors, TEMP_COMMON_FLOORS, TEMP_RESTROOMS } from '@constants';

// todo: fix modal within a modal warning sign (red underline)

type LocationModalProps = {
  initialLocation: any;
  initialFloorCode: string;
  isVisible: boolean;
  onClose: () => void;
  onDone: (location: any) => void;
  showFloorSection?: boolean;
};

const LocationModal = ({
  initialLocation = {},
  initialFloorCode,
  isVisible,
  onClose,
  onDone,
  showFloorSection = false,
}: LocationModalProps) => {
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

  const isNewLocation = Object.keys(initialLocation).length === 0;
  const isButtonDisabled =
    (showFloorSection && !location.floorCode) || !location.description || !location.images.length || !restrooms.length;

  // * if previously added location, set local states (floorCode, description, images) on mount (not in submissions review mode)
  useEffect(() => {
    // console.log('LocationModal useEffect initialLocation:', JSON.stringify(initialLocation, null, 2));
    if (!isNewLocation) {
      setLocation({
        floorCode: initialFloorCode,
        description: initialLocation.description,
        // images: initialLocation.images,
        images: initialLocation.images || [{ uri: initialLocation.imageUrls[0], type: 'temp', name: 'temp' }], // ! temp testing
      });
      setRestrooms(initialLocation.restrooms);
    }
  }, []);

  // * if in submissions review mode, set floorCode state for new location
  useEffect(() => {
    const isReviewingSubmission = !showFloorSection;
    if (isReviewingSubmission && isNewLocation) {
      // console.log('LocationModal useEffect IN SUBMISSIONS REVIEW MODE FOR NEW LOCATION');
      setLocation((prevInfo) => ({ ...prevInfo, floorCode: initialFloorCode }));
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
    // * deselecting restroom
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
    }
    // * selecting restroom
    else {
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

  // * SAVE RESTROOM INFO IN RESTROOM MODAL
  const onPressSaveRestroomInfo = (restroomIndex: number, restroom: any) => {
    console.log('LocationModal onPressSaveRestroomInfo:', restroomIndex);
    setRestrooms((prevRestrooms) => {
      const updatedRestrooms = [...prevRestrooms];
      updatedRestrooms[restroomIndex] = { ...prevRestrooms[restroomIndex], ...restroom };
      return updatedRestrooms;
    });
  };

  // * CLOSE LOCATION MODAL
  const onPressClose = () => {
    let showAlert: boolean;
    const { floorCode, description, images } = location;
    // * for a new location
    if (isNewLocation) {
      showAlert =
        (showFloorSection && floorCode.length > 0) ||
        description.length > 0 ||
        images.length > 0 ||
        restrooms.length > 0;
    }
    // * for a location being editted
    else {
      const changedFloorCode = floorCode !== initialFloorCode;
      const changedDescription = description !== initialLocation.description;
      const changedImage = images[0]?.uri !== initialLocation.images[0].uri; // ! need to wait for imageUrls vs images problem solution (지금은 어쩔 수 없음)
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

  const onPressDone = () => {
    // console.log('LocationModalonPressDone:');
    const locationInfo = { ...location, restrooms };
    onDone(locationInfo); // * update state in upper component
    onClose(); // * close location modal & set selectedLocationIndex back to -1
  };

  const onPressDoneDisabled = () => {
    // * if disabled button is pressed
    !location.images[0]?.uri && setShowLocationPhotoErrorMessage(true);
    showFloorSection && !location.floorCode && setShowFloorCodeErrorMessage(true);
    !location.description && setShowLocationDescriptionErrorMessage(true);
    const hasNotAddedRestroom = restrooms.length === 0;
    hasNotAddedRestroom && setShowRestroomsErrorMessage(true);
  };

  return (
    <FullscreenModal
      headerTitleText={isNewLocation ? 'New Location' : initialLocation.description}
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

        {showFloorSection && (
          <>
            <Label
              text={'What floor is it on?'}
              isRequiredField
              isRedText={showFloorCodeErrorMessage}
              wrapperStyle={{ marginHorizontal: 16 }}
            />
            {showFloorCodeErrorMessage && !showFloorTextField && (
              <Text style={styles.error_message}>Please enter what floor the restroom is on</Text>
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
                { marginBottom: showFloorTextField ? 0 : 12 },
              ]}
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
          </>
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
            const restroom = restroomIndex === -1 ? {} : restrooms[restroomIndex];
            return (
              <RestroomItem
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
          isVisible={showRestroomModal}
          onClose={onPressCloseRestroomModal}
          onSave={onPressSaveRestroomInfo}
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

export default LocationModal;
