import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Label, Text } from '@components';
import RestroomItem from '../LocationsInfo/LocationModal/LocationInfo/RestroomItem';
import RestroomModal from './RestroomModal';
import { BOTTOM_INSET, fontColors } from '@constants';

const TEMP_RESTROOMS = [
  { gender: 'male', type: 'shared' },
  { gender: 'male', type: 'private' },
  { gender: 'female', type: 'shared' },
  { gender: 'female', type: 'private' },
  { gender: 'unisex', type: 'shared' },
  { gender: 'unisex', type: 'private' },
];

type PublicRestroomInfoProps = {
  floors: any;
  setFloors: any;
  showRestroomsErrorMessage: boolean;
};

const PublicRestroomInfo = ({ floors, setFloors, showRestroomsErrorMessage }: PublicRestroomInfoProps) => {
  const [restroomsInfo, setRestroomsInfo] = useState({
    male_shared: {
      isPresent: false,
      // images: [],
      // general: {},
      urinal: { standardCount: 0, hasTroughUrinal: false },
      toilet: { standardCount: 0, accessibleCount: 0 },
      // sink: { faucetCount: 0 },
    },
    male_private: {
      isPresent: false,
      roomCount: 0,
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
    female_shared: {
      isPresent: false,
      urinal: { standardCount: 0, hasTroughUrinal: false },
      toilet: { standardCount: 0, accessibleCount: 0 },
    },
    female_private: {
      isPresent: false,
      roomCount: 0,
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
    unisex_shared: {
      isPresent: false,
      urinal: { standardCount: 0, hasTroughUrinal: false },
      toilet: { standardCount: 0, accessibleCount: 0 },
    },
    unisex_private: {
      isPresent: false,
      roomCount: 0,
      urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
      toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
    },
  });
  // console.log('🇺🇸 restroomsInfo:', JSON.stringify(restroomsInfo, null, 2));
  const [restroomToAdd, setRestroomToAdd] = useState('');
  const [showRestroomModal, setShowRestroomModal] = useState(false);

  const toggleRestroomModalVisibility = () => {
    setShowRestroomModal((prevState) => !prevState);
  };

  // todo: update floors state, not restroomsInfo state
  const onPressRestroomItem = (gender: string, restroomType: string) => {
    const isDeselecting = floors[0].locations[0].restrooms.some(
      (restroom) => restroom.gender === gender && restroom.type === restroomType,
    );
    // * deselecting restroom
    if (isDeselecting) {
      // todo: toggle state showing OverlayModal ('are you sure? you'll lose info you added') -> only if they added extra info!!!
      Alert.alert('Are you sure??'); // ! temp
      setFloors((prevFloors) => {
        const updatedFloors = [...prevFloors];
        const updatedRestrooms = updatedFloors[0].locations[0].restrooms.filter(
          (restroom) => !(restroom.gender === gender && restroom.type === restroomType),
        );
        updatedFloors[0].locations[0].restrooms = updatedRestrooms;
        return updatedFloors;
      });
    }
    // * selecting restroom
    else {
      setFloors((prevFloors) => {
        const updatedFloors = [...prevFloors];
        // * for private restroom
        if (restroomType === 'private') {
          updatedFloors[0].locations[0].restrooms.push({
            gender: gender,
            type: restroomType,
            roomCount: 0,
            // images: [],
            general: {},
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            sink: { hasFaucet: false },
          });
        }
        // * for shared restroom
        else {
          updatedFloors[0].locations[0].restrooms.push({
            gender: gender,
            type: restroomType,
            // images: [],
            general: {},
            urinal: { standardCount: 100, hasTroughUrinal: false },
            toilet: { standardCount: 100, accessibleCount: 0 },
            sink: { faucetCount: 0 },
          });
        }
        return updatedFloors;
      });
    }

    // // * hide error
    // if (showRestroomsErrorMessage) {
    //   setShowRestroomsErrorMessage(false);
    // }
  };

  const onPressAddRestroomInfo = (gender: string, restroomType: string) => {
    setRestroomToAdd(`${gender}_${restroomType}`);
    toggleRestroomModalVisibility();
  };

  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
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
              isSelected={floors[0].locations[0].restrooms.some(
                (restroom) => restroom.gender === gender && restroom.type === type,
              )}
              onPressRestroomItem={() => onPressRestroomItem(gender, type)}
              onPressAddRestroomInfo={() => onPressAddRestroomInfo(gender, type)}
            />
          );
        })}
      </View>

      {showRestroomModal && (
        <RestroomModal
          restroomsInfo={restroomsInfo}
          setRestroomsInfo={setRestroomsInfo}
          genderAndType={restroomToAdd}
          isVisible={showRestroomModal}
          onClose={toggleRestroomModalVisibility}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    //
    borderColor: 'blue',
    borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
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

export default PublicRestroomInfo;
