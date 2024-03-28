import React, { useEffect, useState } from 'react';
import { Alert, ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label, Text } from '@atoms';
import { BottomButton, FormRestroomItem, TextField } from '@molecules';
import { FullscreenModal } from '@organisms';
import { RestroomModal } from '@templates';
import { useToggle, useTranslation } from '@hooks';
import { Gender, LocationInput, RestroomInput, RestroomType } from '@types';
import { colors, fontColors, TEMP_COMMON_FLOORS, TEMP_RESTROOMS } from '@constants';
import { roundDecimalNumber } from '@utils';
import TempLoadingImage from '@images/rectangle_gray.png'; // ! might not be necessary since there will be an image

// todo: REFACTOR
// todo (after MVP): get rid of TypeScript-related red underlines

interface LocationModalProps {
  initialLocation: LocationInput | undefined;
  initialFloorCode: string;
  isAdminMode?: boolean;
  isVisible: boolean;
  onClose: () => void;
  onDone: (floorCode: string, location: LocationInput) => void;
  //
  floorMapImageUrl?: string;
  initialFloorMapCoordinates?: { x: number; y: number } | undefined;
}

const LocationModal = ({
  initialLocation = { description: '', imageUrls: [], restrooms: [] },
  initialFloorCode,
  isAdminMode = false,
  isVisible,
  onClose,
  onDone,
  //
  floorMapImageUrl,
  initialFloorMapCoordinates = undefined,
}: LocationModalProps) => {
  const { description: initialDescription, imageUrls: initialImageUrls, restrooms: initialRestrooms } = initialLocation;
  const [showFloorTextField, toggleFloorTextField] = useToggle();
  const [showRestroomModal, toggleRestroomModal] = useToggle();
  const { t } = useTranslation();

  const [floorCode, setFloorCode] = useState(initialFloorCode);
  const [floorMapCoordinates, setFloorMapCoordinates] = useState<{ x: number; y: number } | undefined>(
    initialFloorMapCoordinates,
  );
  // console.log('floorMapCoordinates:', JSON.stringify(floorMapCoordinates, null, 2));
  // console.log('LocationModal initialFloorCode:', initialFloorCode);
  const [location, setLocation] = useState<{ description: string; imageUrls: string[] }>({
    description: initialDescription,
    imageUrls: initialImageUrls,
  });
  const [restrooms, setRestrooms] = useState<RestroomInput[]>(initialRestrooms);
  const [selectedRestroomIndex, setSelectedRestroomIndex] = useState(-1);
  const [showLocationPhotoErrorMessage, setShowLocationPhotoErrorMessage] = useState(false);
  const [showFloorCodeErrorMessage, setShowFloorCodeErrorMessage] = useState(false);
  const [showLocationDescriptionErrorMessage, setShowLocationDescriptionErrorMessage] = useState(false);
  const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);

  // console.log('LocationModal initialLocation:', JSON.stringify(initialLocation, null, 2));
  // console.log('LocationModal initialFloorCode:', initialFloorCode);
  // console.log('LocationModal isAdminMode:', isAdminMode);
  // console.log('LocationModal floorCode:', floorCode);
  // console.log('🇺🇸 LocationModal location:', JSON.stringify(location, null, 2));
  // console.log('🏳️‍🌈 LocationModal restrooms:', JSON.stringify(restrooms, null, 2));

  const isNewLocation: boolean =
    initialDescription.length === 0 && initialImageUrls.length === 0 && initialRestrooms.length === 0;
  const isPublicRestroom: boolean = initialDescription === 'single_location'; // only in admin mode
  const isStandardPlace: boolean = !isPublicRestroom;
  const isUserMode: boolean = !isAdminMode;
  const isDoneButtonDisabled: boolean =
    (isUserMode && !floorCode) ||
    (isStandardPlace && (!location.description || !location.imageUrls.length)) ||
    !restrooms.length; // TODO:

  // * set floor code to 'single_floor' by default
  useEffect(() => {
    if (!initialFloorCode) {
      setFloorCode('single_floor');
    }
  }, []);

  // * LOCATION IMAGE (single image)
  const onAddImages = (imageUrls: string[]) => {
    setLocation((prevInfo) => ({ ...prevInfo, imageUrls }));
    showLocationPhotoErrorMessage && setShowLocationPhotoErrorMessage(false);
  };

  // todo: disable deleting image if image is required
  const onDeleteImage = () => {
    setLocation((prevInfo) => ({ ...prevInfo, imageUrls: [] }));
    setShowLocationPhotoErrorMessage(true);
  };

  // todo: find a way to get rid of prevImageUrl param?
  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    setLocation((prevInfo) => ({ ...prevInfo, imageUrls: [newImageUrl] }));
    showLocationPhotoErrorMessage && setShowLocationPhotoErrorMessage(false);
  };

  // * LOCATION FLOOR
  const onPressFloorButton = (selectedFloorCode: string) => {
    // console.log('onPressFloorButton:', floorCode, selectedFloorCode);
    const isSelectedFloor = floorCode === selectedFloorCode;
    setFloorCode(isSelectedFloor ? '' : selectedFloorCode); // floorOrder: isSelectedFloor ? 0 : order;
    setShowFloorCodeErrorMessage(isSelectedFloor); // * show floor code error message if floor is deselected
    showFloorTextField && toggleFloorTextField(); // * hide floor text field if currently shown
  };

  const onPressTypeFloor = () => {
    setFloorCode(''); // initialize floor code to ''
    toggleFloorTextField(); // * toggle floor text field visibility
  };

  const onBlurFloorTextField = () => {
    setShowFloorCodeErrorMessage(!floorCode.length);
  };

  // * LOCATION DESCRIPTION
  const onBlurLocationDescription = () => {
    setShowLocationDescriptionErrorMessage(!location.description.length);
  };

  // * LOCATION RESTROOMS
  // * selecting restroom - update restrooms state (fixed setState ✅)
  const onAddRestroom = (gender: Gender, restroomType: RestroomType) => {
    setRestrooms((prevRestrooms) => {
      const updatedRestrooms = [...prevRestrooms];
      const isPrivateRestroom = restroomType === 'private';
      const newRestroom: RestroomInput = isPrivateRestroom
        ? {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            roomCount: 0,
            // general: {},
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            sink: { hasFaucet: false },
          }
        : {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            // general: {},
            toilet: { standardCount: 0, accessibleCount: 0 },
            urinal: { standardCount: 0, hasTroughUrinal: false },
            sink: { faucetCount: 0 },
          };
      updatedRestrooms.push(newRestroom);
      return updatedRestrooms;
    });
  };

  // * deselecting restroom - update restrooms state (fixed setState ✅)
  const onRemoveRestroom = (restroomIndex: number) => {
    setRestrooms((prevRestrooms) => {
      const updatedRestrooms = [...prevRestrooms];
      updatedRestrooms.splice(restroomIndex, 1); // splice(start, deleteCount)
      return updatedRestrooms;
    });
  };

  const onPressRestroomItem = (gender: Gender, restroomType: RestroomType, restroomIndex: number) => {
    const isSelecting = restroomIndex === -1;
    if (isSelecting) {
      // * selecting restroom
      onAddRestroom(gender, restroomType);
    } else {
      // * deselecting restroom
      const restroom = restrooms[restroomIndex];
      const isSharedRestroom = restroomType === 'shared';
      const { imageUrls, roomCount, urinal, toilet, sink } = restroom;
      const noImage = imageUrls.length === 0;
      const noRoomCount = roomCount === 0;
      const noUrinalInfo = isSharedRestroom
        ? urinal.standardCount === 0 && !urinal.hasTroughUrinal
        : !urinal.hasStandardUrinal && !urinal.hasTroughUrinal;
      const noToiletInfo = isSharedRestroom
        ? toilet.standardCount === 0 && toilet.accessibleCount === 0
        : !toilet.hasStandardToilet && !toilet.hasAccessibleToilet;
      const noSinkInfo = isSharedRestroom ? sink.faucetCount === 0 : !sink.hasFaucet;
      const noAddedInfo = noImage && (isSharedRestroom || noRoomCount) && noUrinalInfo && noToiletInfo && noSinkInfo;
      if (noAddedInfo) {
        onRemoveRestroom(restroomIndex);
      } else {
        Alert.alert(
          t('restroom_item.restroom_item_deselect_alert_title'),
          t('restroom_item.restroom_item_deselect_alert_subtitle'),
          [
            { text: t('common.cancel'), style: 'cancel' },
            { text: t('restroom_item.deselect'), onPress: () => onRemoveRestroom(restroomIndex) },
          ],
        );
      }
    }
  };

  const onPressAddEditRestroomInfo = (restroomIndex: number) => {
    setSelectedRestroomIndex(restroomIndex); // * set selectedRestroomIndex
    toggleRestroomModal(); // * show restroom modal
  };

  // * CLOSE RESTROOM MODAL
  const onPressCloseRestroomModal = () => {
    toggleRestroomModal(); // * hide restroom modal
  };

  // * SAVE RESTROOM INFO IN RESTROOM MODAL (fixed setState ✅)
  const onPressDoneRestroomModal = (restroom: any, restroomIndex: number) => {
    setRestrooms((prevRestrooms) => {
      const updatedRestrooms = [...prevRestrooms];
      updatedRestrooms[restroomIndex] = { ...prevRestrooms[restroomIndex], ...restroom };
      return updatedRestrooms;
    });
    // toggleRestroomModal(); // * hide restroom modal
  };

  // * CLOSE LOCATION MODAL
  const onPressClose = () => {
    // console.log('onPressClose:');
    let showAlert: boolean;
    const { description, imageUrls } = location;
    if (isNewLocation) {
      // * for a new location
      showAlert =
        (isUserMode && floorCode.length > 0) || description.length > 0 || imageUrls.length > 0 || restrooms.length > 0; // TODO:
    } else {
      // * for a location being editted
      const changedFloorCode = floorCode !== initialFloorCode;
      const changedDescription = description !== initialDescription;
      const changedImage = imageUrls[0] !== initialImageUrls[0];
      const changedRestrooms =
        initialRestrooms.length !== restrooms.length ||
        initialRestrooms.some((savedRestroom, index) => {
          const { gender, type } = savedRestroom; // general, sink
          const restroomIndex = restrooms.findIndex((restroom) => restroom.gender === gender && restroom.type === type);
          const isDifferent = JSON.stringify(savedRestroom) !== JSON.stringify(restrooms[restroomIndex]);
          return isDifferent;
        });
      showAlert = changedFloorCode || changedDescription || changedImage || changedRestrooms;
    }
    if (showAlert) {
      // * if some info has already been added, alert user
      Alert.alert(t('common.close_with_info_added_alert_title'), t('common.close_with_info_added_alert_subtitle'), [
        { text: t('common.keep_editing'), style: 'cancel' },
        { text: t('common.lose_changes'), onPress: onClose }, // * close location modal
      ]);
    } else {
      onClose(); // * if no info has been added/editted, close modal
    }
  };

  const onPressDone = () => {
    const locationInfo = { ...location, restrooms, floorMapCoordinates };
    onDone(floorCode, locationInfo); // * update state in upper component
    onClose(); // * close location modal & set selectedLocationIndex back to -1
  };

  // * if disabled button is pressed
  const onPressDoneDisabled = () => {
    !location.imageUrls[0] && setShowLocationPhotoErrorMessage(true); // TODO:
    isUserMode && !floorCode && setShowFloorCodeErrorMessage(true);
    !location.description && setShowLocationDescriptionErrorMessage(true);
    !restrooms.length && setShowRestroomsErrorMessage(true);
  };

  const onPressFloorMap = (event: TouchEvent) => {
    // console.log('onPressFloorMap event', event?.nativeEvent.locationX, event?.nativeEvent.locationY);
    setFloorMapCoordinates({
      x: roundDecimalNumber(event?.nativeEvent.locationX),
      y: roundDecimalNumber(event?.nativeEvent.locationY),
    });
  };

  return (
    <FullscreenModal
      headerTitleText={isNewLocation ? t('location_modal.new_location') : initialDescription}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {floorMapImageUrl && (
          <Pressable
            onPress={(event) => onPressFloorMap(event)}
            style={{
              // borderColor: 'red',
              // borderWidth: 1,
              marginBottom: 24,
            }}
          >
            <ImageBackground
              source={{ uri: floorMapImageUrl }}
              defaultSource={TempLoadingImage}
              resizeMode={'contain'}
              imageStyle={styles.floor_map_image}
              style={styles.floor_map_image_background}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  left: floorMapCoordinates?.x,
                  top: floorMapCoordinates?.y,
                  backgroundColor: colors.RED,
                  borderColor: colors.WHITE,
                  borderWidth: 1,
                  borderRadius: 12,
                  transform: [{ translateX: -13 }, { translateY: -13 }],
                }}
              />
            </ImageBackground>
          </Pressable>
        )}

        {isStandardPlace && (
          <View style={styles.photos_section_wrapper}>
            <Label
              text={t('location_modal.location_photo')}
              isRequiredField
              isRedText={showLocationPhotoErrorMessage}
            />
            {showLocationPhotoErrorMessage && (
              <Text style={[styles.error_message, { marginHorizontal: 0 }]}>
                {t('location_modal.location_photo_error_message')}
              </Text>
            )}
            <Text style={styles.photos_section_description_text}>{t('location_modal.location_photo_description')}</Text>
            <ImageInput
              imageUrl={location.imageUrls[0]}
              onAddImages={onAddImages}
              onDeleteImage={onDeleteImage}
              onReplaceImage={onReplaceImage}
            />
          </View>
        )}

        {isUserMode && (
          <>
            <Label
              text={t('location_modal.what_floor_is_it_on')}
              isRequiredField
              isRedText={showFloorCodeErrorMessage}
              wrapperStyle={{ marginHorizontal: 16 }}
            />
            {showFloorCodeErrorMessage && !showFloorTextField && (
              <Text style={styles.error_message}>{t('location_modal.what_floor_is_it_on_error_message')}</Text>
            )}
            <Text style={styles.floors_section_description_text}>
              {t('location_modal.what_floor_is_it_on_description')}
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
                text={t('location_modal.type_floor')}
                buttonType={'outlined'}
                onPress={onPressTypeFloor}
                buttonStyle={{ backgroundColor: showFloorTextField ? colors.PRIMARY : null }}
              />
              <Button
                text={t('floors_full_name.single_floor')}
                // text={t('location_modal.not_applicable_abbreviated')}
                theme={floorCode === 'single_floor' ? 'primary' : 'light_gray'}
                onPress={() => onPressFloorButton('single_floor')}
                buttonStyle={{ marginHorizontal: 4, paddingVertical: 0 }}
              />
              {TEMP_COMMON_FLOORS.map((floor) => {
                const { id /*tempEngShortName*/ } = floor;
                const isSelectedFloor = floorCode === id;
                return (
                  <Button
                    key={id}
                    text={t(`floors_abbreviation.${id}`)}
                    // text={tempEngShortName}
                    theme={isSelectedFloor ? 'primary' : 'light_gray'}
                    onPress={() => onPressFloorButton(id)}
                    buttonStyle={styles.floor_button_wrapper}
                  />
                );
              })}
            </ScrollView>

            {showFloorTextField && (
              <TextField
                placeholder={t('location_modal.floor_name_placeholder')}
                value={floorCode}
                isRequiredField
                showErrorMessage={showFloorCodeErrorMessage}
                errorMessage={t('location_modal.floor_name_error_message')}
                onChangeText={setFloorCode}
                onBlur={onBlurFloorTextField}
              />
            )}
          </>
        )}

        {isStandardPlace && (
          <TextField
            labelText={t('location_modal.where_is_it_located')}
            placeholder={t('location_modal.where_is_it_located_placeholder')}
            value={location.description}
            isRequiredField
            showErrorMessage={showLocationDescriptionErrorMessage}
            errorMessage={t('location_modal.where_is_it_located_error_message')}
            onChangeText={(text: string) => setLocation((prevInfo) => ({ ...prevInfo, description: text }))}
            onBlur={onBlurLocationDescription}
          />
        )}

        <Label
          text={t('location_modal.restrooms')}
          isRequiredField
          isRedText={showRestroomsErrorMessage}
          wrapperStyle={styles.restrooms_label_wrapper}
        />
        {showRestroomsErrorMessage && (
          <Text style={styles.error_message}>{t('location_modal.restrooms_error_message')}</Text>
        )}
        <View style={styles.restroom_items_wrapper}>
          {TEMP_RESTROOMS.map((tempRestroom) => {
            const { gender, type } = tempRestroom;
            const restroomIndex = restrooms.findIndex(
              (restroom) => `${restroom.gender}_${restroom.type}` === `${gender}_${type}`,
            );
            const restroom: RestroomInput | {} = restroomIndex === -1 ? {} : restrooms[restroomIndex];
            return (
              <FormRestroomItem
                key={`${gender}${type}`}
                gender={gender}
                type={type}
                isSelected={Object.keys(restroom).length > 0}
                imageCount={restroom.imageUrls?.length}
                roomCount={restroom.roomCount}
                // * urinal
                urinalStandardCount={restroom.urinal?.standardCount}
                hasUrinalStandard={restroom.urinal?.standardCount > 0 || restroom.urinal?.hasStandardUrinal}
                hasUrinalTrough={restroom.urinal?.hasTroughUrinal}
                // * toilet
                toiletStandardCount={restroom.toilet?.standardCount}
                hasToiletStandard={restroom.toilet?.standardCount > 0 || restroom.toilet?.hasStandardToilet}
                toiletAccessibleCount={restroom.toilet?.accessibleCount}
                hasToiletAccessible={restroom.toilet?.accessibleCount > 0 || restroom.toilet?.hasAccessibleToilet}
                // * sink
                sinkFaucetCount={restroom.sink?.faucetCount}
                hasSinkFaucet={restroom.sink?.faucetCount > 0 || restroom.sink?.hasFaucet}
                onPress={() => onPressRestroomItem(gender, type, restroomIndex)}
                // onPressAddEditInfo={() => onPressAddEditRestroomInfo(gender, type)}
                onPressAddEditInfo={() => onPressAddEditRestroomInfo(restroomIndex)}
              />
            );
          })}
        </View>
      </ScrollView>
      <>
        {showRestroomModal && (
          <RestroomModal
            initialRestroom={restrooms[selectedRestroomIndex]}
            restroomIndex={selectedRestroomIndex}
            isVisible={showRestroomModal}
            onClose={onPressCloseRestroomModal}
            onDone={onPressDoneRestroomModal}
          />
        )}
      </>
      <BottomButton
        text={isAdminMode ? t('common.done') : t('common.save')}
        isDisabled={isDoneButtonDisabled}
        showErrorMessageOnPress
        onPress={isDoneButtonDisabled ? onPressDoneDisabled : onPressDone}
      />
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

  floor_map_image_background: {
    height: 300,
    // width: '100%',
    // marginBottom: 24,
    // marginHorizontal: 8,
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  floor_map_image: {
    height: '100%',
    // borderRadius: 10,
    // borderColor: 'green',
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
});

export default LocationModal;
