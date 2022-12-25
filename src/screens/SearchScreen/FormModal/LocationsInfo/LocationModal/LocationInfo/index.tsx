import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Button, ImageInput, Label, RequiredTextField, Text } from '@components';
import RestroomItem from './RestroomItem';
import { colors, fontColors } from '@constants';

// todo: refactor

const TEMP_COMMON_FLOORS = [
  // { id: 'single_floor', tempEngShortName: 'N/A' },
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
  // isPublicRestroom: boolean;
  locationInfo: any;
  setLocationInfo: any;
  showLocationPhotoErrorMessage: any;
  setShowLocationPhotoErrorMessage: any;
  showFloorCodeErrorMessage: any;
  setShowFloorCodeErrorMessage: any;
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
  // isPublicRestroom,
  locationInfo,
  setLocationInfo,
  showLocationPhotoErrorMessage,
  setShowLocationPhotoErrorMessage,
  showFloorCodeErrorMessage,
  setShowFloorCodeErrorMessage,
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
  //   if (!locationInfo.floorCode.length) {
  // //   if (!floorCode.length) {
  //     setShowFloorCodeErrorMessage(true);
  //   } else {
  //     setShowFloorCodeErrorMessage(false);
  //   }
  // };
  // console.log('⭐️ LocationInfo locationInfo.imageFile:', locationInfo.imageFile);

  const onPressFloorButton = (floor: string) => {
    let isSelectedFloor;
    setLocationInfo((prevInfo) => {
      isSelectedFloor = prevInfo.floorCode === floor;
      return { ...prevInfo, floorCode: isSelectedFloor ? '' : floor };
    });

    setShowFloorCodeErrorMessage(isSelectedFloor);
    // setFloorCode((prevFloorCode) => {
    //   const isSelectedFloor = prevFloorCode === floor;
    //   return isSelectedFloor ? '' : floor;
    // });
  };

  const onBlurLocationDescription = () => {
    if (!locationInfo.description.length) {
      setShowLocationDescriptionErrorMessage(true);
    } else {
      setShowLocationDescriptionErrorMessage(false);
    }
  };

  // const addImage = (imageFile: any) => {
  //   console.log('LocationInfo addImage', JSON.stringify(imageFile, null, 2));
  // };

  // const replaceBlahImage = (prevImageUri: string, newImageFile: any) => {
  //   //
  // };

  const onPressRestroomItem = (gender: string, restroomType: string) => {
    const isDeselecting = restroomsInfo[`${gender}_${restroomType}`].isPresent;
    // * deselecting restroom
    if (isDeselecting) {
      let isRestroomInfoMissing; // todo refactor code related to isRestroomInfoMissing (messy)
      // todo: toggle state showing OverlayModal ('are you sure? you'll lose info you added') -> only if they added extra info!!!
      Alert.alert('Are you sure??'); // ! temp
      setRestroomsInfo((prevInfo) => {
        const updatedInfo = { ...prevInfo };
        // * for private restroom
        if (restroomType === 'private') {
          updatedInfo[`${gender}_${restroomType}`] = {
            isPresent: false,
            roomCount: 0,
            images: [],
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
            images: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
        }
        // console.log('😎 DESELECT updatedInfo:', JSON.stringify(updatedInfo, null, 2));

        isRestroomInfoMissing = !TEMP_RESTROOMS.some((restroom) => {
          return updatedInfo[`${restroom.gender}_${restroom.type}`].isPresent;
        });

        return updatedInfo;
      });

      // console.log('💰 restroomsInfo', JSON.stringify(restroomsInfo, null, 2));

      // * show error
      // const isRestroomInfoMissing = !TEMP_RESTROOMS.some((restroom) => {
      //   const { gender, type } = restroom;
      //   return restroomsInfo[`${gender}_${type}`].isPresent;
      // });
      // console.log('💰 isRestroomInfoMissing:', isRestroomInfoMissing);
      if (isRestroomInfoMissing) {
        // console.log('OOHHHHH YEAH 1');
        setShowRestroomsErrorMessage(true);
      }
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
        // console.log('😎 SELECT updatedInfo:', JSON.stringify(updatedInfo, null, 2));
        return updatedInfo;
      });
    }

    // * hide error
    if (showRestroomsErrorMessage) {
      // console.log('OOHHHHH YEAH 2');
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
        <Label text={'Location photo'} isRequiredField isRedText={showLocationPhotoErrorMessage} />
        {showLocationPhotoErrorMessage && (
          <Text style={[styles.error_message, { marginHorizontal: 0 }]}>Please add a photo (temp text)</Text>
        )}
        <Text style={styles.photos_section_description_text}>Upload a photo of the restroom location</Text>
        <ImageInput
          imageUri={locationInfo.imageFile?.uri || ''}
          onAddImage={(imageFile: any) => {
            // console.log('LocationInfo onAddImage imageFile:', JSON.stringify(imageFile, null, 2));
            setLocationInfo((prevInfo) => {
              return { ...prevInfo, imageFile };
            });
            if (showLocationPhotoErrorMessage) {
              setShowLocationPhotoErrorMessage(false);
            }
          }}
          onDeleteImage={() => {
            // console.log('onDeleteImage:');
            setLocationInfo((prevInfo) => {
              return { ...prevInfo, imageFile: { uri: '', type: '', name: '' } };
            });
            setShowLocationPhotoErrorMessage(true);
          }}
          onReplaceImage={(prevImageUri: string, newImageFile: any) => {
            // console.log('onReplaceImage imageUri:', newImageFile);
            setLocationInfo((prevInfo) => {
              return { ...prevInfo, imageFile: newImageFile };
            });
            if (showLocationPhotoErrorMessage) {
              setShowLocationPhotoErrorMessage(false);
            }
          }}
          // onChangeImage={(imageUri) => {
          //   console.log('onChangeImage imageUri:', imageUri);
          // }}
        />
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
      <Text style={styles.floors_section_description_text}>Select 'N/A' if the place only has a single floor</Text>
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
        <Button
          text={'N/A'}
          onPress={() => onPressFloorButton('single_floor')}
          buttonStyle={[
            styles.floor_button_wrapper,
            { backgroundColor: locationInfo.floorCode === 'single_floor' ? colors.PRIMARY : colors.GRAY_LINE_1 },
          ]}
        />
        {TEMP_COMMON_FLOORS.map((floor) => {
          const { id, tempEngShortName } = floor;
          const isSelectedFloor = locationInfo.floorCode === id;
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
        value={locationInfo.floorCode}
        // value={floorCode}
        showErrorMessage={showFloorCodeErrorMessage}
        errorMessage={'Please enter what floor the restroom is on'}
        onChangeText={(text) => {
          setLocationInfo((prevInfo) => {
            return { ...prevInfo, floorCode: text };
          });
        }}
        // onChangeText={setFloorCode}
        onBlur={onBlurFloorName}
      /> */}

      <RequiredTextField
        labelText={'Where is it located?'}
        placeholder={'e.g. near the booths, in the back, etc.'}
        value={locationInfo.description}
        showErrorMessage={showLocationDescriptionErrorMessage}
        errorMessage={'Please describe where the restroom is located'}
        onChangeText={(text) => {
          setLocationInfo((prevInfo) => {
            return { ...prevInfo, description: text };
          });
        }}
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

// {
//   !isPublicRestroom && (
//     <View style={{ borderColor: 'red', borderWidth: 1 }}>
//       <View style={styles.photos_section_wrapper}>
//         <Label text={'Location photo'} isRequiredField isRedText={showLocationPhotoErrorMessage} />
//         {showLocationPhotoErrorMessage && (
//           <Text style={[styles.error_message, { marginHorizontal: 0 }]}>Please add a photo (temp text)</Text>
//         )}
//         <Text style={styles.photos_section_description_text}>Upload a photo of the restroom location</Text>
//         <ImageInput
//           imageUri={locationInfo.imageFile?.uri || ''}
//           onAddImage={(imageFile: any) => {
//             console.log('LocationInfo onAddImage imageFile:', JSON.stringify(imageFile, null, 2));
//             setLocationInfo((prevInfo) => {
//               return { ...prevInfo, imageFile };
//             });
//             if (showLocationPhotoErrorMessage) {
//               setShowLocationPhotoErrorMessage(false);
//             }
//           }}
//           onDeleteImage={() => {
//             // console.log('onDeleteImage:');
//             setLocationInfo((prevInfo) => {
//               return { ...prevInfo, imageFile: { uri: '', type: '', name: '' } };
//             });
//             setShowLocationPhotoErrorMessage(true);
//           }}
//           onReplaceImage={(prevImageUri: string, newImageFile: any) => {
//             // console.log('onReplaceImage imageUri:', newImageFile);
//             setLocationInfo((prevInfo) => {
//               return { ...prevInfo, imageFile: newImageFile };
//             });
//             if (showLocationPhotoErrorMessage) {
//               setShowLocationPhotoErrorMessage(false);
//             }
//           }}
//           // onChangeImage={(imageUri) => {
//           //   console.log('onChangeImage imageUri:', imageUri);
//           // }}
//         />
//       </View>

//       <Label
//         text={'What floor is it on?'}
//         isRequiredField
//         isRedText={showFloorCodeErrorMessage}
//         wrapperStyle={{ marginHorizontal: 16 }}
//       />
//       {showFloorCodeErrorMessage && (
//         <Text style={styles.error_message}>Please enter what floor the restroom is on</Text>
//       )}
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
//         style={styles.horizontal_scrollable_floor_buttons_wrapper}
//       >
//         <Button
//           text={'Type floor'}
//           buttonType={'outlined'}
//           // buttonStyle={{ backgroundColor: colors.GRAY_LINE_1 }}
//         />
//         <Button
//           text={'FUCK'}
//           onPress={() => onPressFloorButton('single_floor')}
//           buttonStyle={[
//             styles.floor_button_wrapper,
//             { backgroundColor: locationInfo.floorCode === 'single_floor' ? colors.PRIMARY : colors.GRAY_LINE_1 },
//           ]}
//         />
//         {TEMP_COMMON_FLOORS.map((floor) => {
//           const { id, tempEngShortName } = floor;
//           const isSelectedFloor = locationInfo.floorCode === id;
//           return (
//             <Button
//               key={id}
//               text={tempEngShortName}
//               onPress={() => onPressFloorButton(id)}
//               buttonStyle={[
//                 styles.floor_button_wrapper,
//                 { backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1 },
//               ]}
//             />
//           );
//         })}
//       </ScrollView>

//       {/* <RequiredTextField
//   labelText={'What floor is it on?'}
//   placeholder={'e.g. 3F, Third Floor, etc.'}
//   value={locationInfo.floorCode}
//   // value={floorCode}
//   showErrorMessage={showFloorCodeErrorMessage}
//   errorMessage={'Please enter what floor the restroom is on'}
//   onChangeText={(text) => {
//     setLocationInfo((prevInfo) => {
//       return { ...prevInfo, floorCode: text };
//     });
//   }}
//   // onChangeText={setFloorCode}
//   onBlur={onBlurFloorName}
// /> */}

//       <RequiredTextField
//         labelText={'Where is it located?'}
//         placeholder={'e.g. near the booths, in the back, etc.'}
//         value={locationInfo.description}
//         showErrorMessage={showLocationDescriptionErrorMessage}
//         errorMessage={'Please describe where the restroom is located'}
//         onChangeText={(text) => {
//           setLocationInfo((prevInfo) => {
//             return { ...prevInfo, description: text };
//           });
//         }}
//         onBlur={onBlurLocationDescription}
//       />
//     </View>
//   );
// }
