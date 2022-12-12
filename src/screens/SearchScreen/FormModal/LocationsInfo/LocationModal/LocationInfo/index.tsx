import React from 'react';
import { Alert, ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { Button, Icon, Label, RequiredTextField, Text } from '@components';
import RestroomItem from './RestroomItem';
import { colors, fontColors } from '@constants';

const TEMP_COMMON_FLOORS = [
  { id: 'floor_b2', tempEngShortName: 'B2' },
  { id: 'floor_b1', tempEngShortName: 'B1' },
  { id: 'floor_1', tempEngShortName: '1F' },
  { id: 'floor_2', tempEngShortName: '2F' },
  { id: 'floor_3', tempEngShortName: '3F' },
  { id: 'floor_4', tempEngShortName: '4F' },
];

const TEMP_RESTROOMS = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

type LocationInfoProps = {
  floorCode: any;
  setFloorCode: any;
  locationDescription: any;
  setLocationDescription: any;
  locationImageUrl: string;
  setLocationImageUrl: any;
  showFloorCodeErrorMessage: any;
  // setShowFloorCodeErrorMessage: any;
  showLocationDescriptionErrorMessage: any;
  setShowLocationDescriptionErrorMessage: any;
  showRestroomsErrorMessage: any;
  setShowRestroomsErrorMessage: any;
  restroomsInfo: any;
  setRestroomsInfo: any;
  setRestroomToAdd: any;
  goToNextStep: () => void;
};

const LocationInfo = ({
  floorCode,
  setFloorCode,
  locationDescription,
  setLocationDescription,
  locationImageUrl,
  setLocationImageUrl,
  showFloorCodeErrorMessage,
  // setShowFloorCodeErrorMessage,
  showLocationDescriptionErrorMessage,
  setShowLocationDescriptionErrorMessage,
  showRestroomsErrorMessage,
  setShowRestroomsErrorMessage,
  restroomsInfo,
  setRestroomsInfo,
  setRestroomToAdd,
  goToNextStep,
}: LocationInfoProps) => {
  // const onBlurFloorName = () => {
  //   if (!floorCode.length) {
  //     setShowFloorCodeErrorMessage(true);
  //   } else {
  //     setShowFloorCodeErrorMessage(false);
  //   }
  // };

  const onPressFloorButton = (floor: string) => {
    setFloorCode((prevFloorCode) => {
      const isSelectedFloor = prevFloorCode === floor;
      return isSelectedFloor ? '' : floor;
    });
  };

  const onBlurLocationDescription = () => {
    if (!locationDescription.length) {
      setShowLocationDescriptionErrorMessage(true);
    } else {
      setShowLocationDescriptionErrorMessage(false);
    }
  };

  // * show camera or library modal
  const onPressImage = () => {
    console.log('onPressImage:');
    // toggleCameraOrLibraryModalVisibility();
    Alert.alert(
      'Select Image', // ! temp text
      'Choose from options', // ! temp text
      [
        { text: 'Take Photo', onPress: takePhoto, style: 'default' }, // style works only on iOS
        { text: 'Choose from Library', onPress: chooseFromLibrary, style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  const takePhoto = async () => {
    try {
      console.log('takePhoto:');
      const result = await launchCamera(
        {
          mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
          quality: 0.5, // photo
          cameraType: 'back',
          presentationStyle: 'currentContext',
        },
        () => {
          console.log('takePhoto CALLBACK');
        },
      );
      console.log('result:', JSON.stringify(result, null, 2));
      if (result.didCancel) {
        return;
      }
      setLocationImageUrl(result.assets[0].uri);
    } catch (error) {
      console.log('❌ takePhoto error:', error);
    }
  };

  const chooseFromLibrary = async () => {
    console.log('chooseFromLibrary');
    try {
      const result = await launchImageLibrary(
        {
          mediaType: 'photo', // 'mixed' only supported for launchImageLibrary
          quality: 0.5, // photo
          selectionLimit: 0,
          presentationStyle: 'currentContext',
        },
        () => {
          console.log('chooseFromLibrary CALLBACK');
        },
      );
      console.log('result:', JSON.stringify(result, null, 2));
      if (result.didCancel) {
        return;
      }
      setLocationImageUrl(result.assets[0].uri);
    } catch (error) {
      console.log('❌ chooseFromLibrary error:', error);
    }
  };

  const onPressRestroomItem = (gender: string, restroomType: string) => {
    const isDeselecting = restroomsInfo[`${gender}_${restroomType}`].isPresent;
    // * deselecting restroom
    if (isDeselecting) {
      // todo: toggle state showing OverlayModal ('are you sure? you'll lose info you added') -> only if they added extra info!!!
      Alert.alert('Are you sure??'); // ! temp
      setRestroomsInfo((prevInfo) => {
        const updatedInfo = { ...prevInfo };
        // * for private restroom
        if (restroomType === 'private') {
          updatedInfo[`${gender}_${restroomType}`] = {
            isPresent: false,
            // images: [],
            roomCount: 0,
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
        }
        // * for shared restroom
        else {
          updatedInfo[`${gender}_${restroomType}`] = {
            isPresent: false,
            // images: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
        }
        console.log('😎 DESELECT updatedInfo:', JSON.stringify(updatedInfo, null, 2));
        return updatedInfo;
      });
    }
    // * selecting restroom
    else {
      // todo: toggle state showing 'Add Info' button
      setRestroomsInfo((prevInfo) => {
        const updatedInfo = { ...prevInfo };
        updatedInfo[`${gender}_${restroomType}`].isPresent = !updatedInfo[`${gender}_${restroomType}`].isPresent;
        if (restroomType === 'private') {
          updatedInfo[`${gender}_${restroomType}`].roomCount = 1;
        }
        console.log('😎 SELECT updatedInfo:', JSON.stringify(updatedInfo, null, 2));
        return updatedInfo;
      });
    }

    // * hide error
    if (showRestroomsErrorMessage) {
      setShowRestroomsErrorMessage(false);
    }
  };

  const onPressAddRestroomInfo = (gender: string, restroomType: string) => {
    setRestroomToAdd(`${gender}_${restroomType}`);
    goToNextStep();
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.photos_section_wrapper}>
        <Label text={'Location photo'} isRequiredField />
        <Text style={styles.photos_section_description_text}>Upload a photo of the restroom location</Text>
        {/* <HorizontalImageList
          list={placeInfo.images}
          onAddImage={(imageUri: string) => {
            console.log('HorizontalImageList onAddImage imageUri:', imageUri);
            // setPlaceInfo((prevInfo) => {
            //   return { ...prevInfo, images: [...prevInfo.images, imageUri] };
            // });
          }}
          onDeleteImage={(imageUri: string) => {
            // setPlaceInfo((prevInfo) => {
            //   const updatedInfo = { ...prevInfo };
            //   const updatedImages = updatedInfo.images.filter((image) => image !== imageUri);
            //   updatedInfo.images = updatedImages;
            //   return updatedInfo;
            //   // return { ...prevInfo, images: [...prevInfo.images, imageUri] };
            // });
          }}
        /> */}
        <Pressable
          onPress={onPressImage}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            height: 100,
            width: 100,
            borderRadius: 10,
            backgroundColor: colors.GRAY_LINE_1,
            borderColor: 'blue',
            borderWidth: 1,
          }}
        >
          {locationImageUrl ? (
            <ImageBackground
              source={{ uri: locationImageUrl }}
              resizeMode={'cover'}
              imageStyle={{
                borderRadius: 10,
              }}
              style={{
                height: 100,
                width: 100,
                marginHorizontal: 8,
                borderColor: 'blue',
                borderWidth: 1,
              }}
            >
              <Icon
                icon={'clear'}
                iconStyle={{ position: 'absolute', top: 0, right: 0, borderColor: 'orange', borderWidth: 1 }}
              />
            </ImageBackground>
          ) : (
            <Icon icon={'add'} />
          )}
        </Pressable>
      </View>

      <Label
        text={'What floor is it on?'}
        isRequiredField
        isRedText={showFloorCodeErrorMessage}
        wrapperStyle={{ marginHorizontal: 16 }}
      />
      {showFloorCodeErrorMessage && (
        <Text style={styles.error_message}>Please enter what floor the restroom is on</Text>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
        style={styles.horizontal_scrollable_floor_buttons_wrapper}
      >
        <Button
          text={'Type floor'}
          buttonType={'outlined'}
          // buttonStyle={{ backgroundColor: colors.GRAY_LINE_1 }}
        />
        {TEMP_COMMON_FLOORS.map((floor) => {
          const { id, tempEngShortName } = floor;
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

      {/* <RequiredTextField
        labelText={'What floor is it on?'}
        placeholder={'e.g. 3F, Third Floor, etc.'}
        value={floorCode}
        showErrorMessage={showFloorCodeErrorMessage}
        errorMessage={'Please enter what floor the restroom is on'}
        onChangeText={setFloorCode}
        onBlur={onBlurFloorName}
      /> */}

      <RequiredTextField
        labelText={'Where is it located?'}
        placeholder={'e.g. near the booths, in the back, etc.'}
        value={locationDescription}
        showErrorMessage={showLocationDescriptionErrorMessage}
        errorMessage={'Please describe where the restroom is located'}
        onChangeText={setLocationDescription}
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
        {TEMP_RESTROOMS.map((restroom) => {
          const { gender, type } = restroom;
          return (
            <RestroomItem
              key={`${gender}${type}`}
              gender={gender}
              type={type}
              isSelected={restroomsInfo[`${gender}_${type}`].isPresent}
              onPressRestroomItem={() => onPressRestroomItem(gender, type)}
              onPressAddRestroomInfo={() => onPressAddRestroomInfo(gender, type)}
            />
          );
        })}
      </View>

      {/* <Button
        text={'Add more details'}
        iconLeft={'add'}
        buttonType={'text'}
        buttonStyle={{
          alignSelf: 'flex-start',
          marginTop: 24,
          // borderColor: 'red',
          // borderWidth: 5,
        }}
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    // flex: 1,
    // borderColor: 'blue',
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
  // photo_wrapper: {
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   width: 100,
  //   height: 100,
  //   padding: 16,
  //   backgroundColor: colors.LIGHT_GRAY, // ! color too dark
  //   borderRadius: 10,
  // },

  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 12,
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    // flexGrow: 0,
    marginBottom: 12,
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

export default LocationInfo;
