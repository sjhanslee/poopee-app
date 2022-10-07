import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Heading, Label, Screen, Text, TextField, TwoButtons } from '@components';
import routes from '@routes';
import { colors, fontColors } from '@constants';

// todo: separate RestroomFacilityItem from file, or move inside AddRestroomLocationInfoScreen component as a function
// interface someProps {
//   gender: 'mens' | 'womens' | 'unisex';
//   category: 'public' | 'private';
// }

const TEMP_GENDERS_AND_CATEGORIES = [
  { gender: 'mens', category: 'public' },
  { gender: 'mens', category: 'private' },
  { gender: 'womens', category: 'public' },
  { gender: 'womens', category: 'private' },
  { gender: 'unisex', category: 'public' },
  { gender: 'unisex', category: 'private' },
];

const AddRestroomLocationInfoScreen = ({ navigation, route }) => {
  const { hasMultipleFloors } = route.params;
  // console.log('AddRestroomLocationInfoScreen hasMultipleFloors:', hasMultipleFloors);
  const [floorInput, setFloorInput] = useState<string>('');
  const [isFloorInputErrorMessageVisible, setIsFloorInputErrorMessageVisible] = useState<boolean>(false);
  const [locationDescriptionInput, setLocationDescriptionInput] = useState<string>('');
  const [isLocationDescriptionErrorMessageVisible, setIsLocationDescriptionErrorMessageVisible] =
    useState<boolean>(false);
  const [restroomLocationInfo, setRestroomLocationInfo] = useState({
    locationDescription: '',
    directions: '',
    costStatus: null,
    placeFacilities: [],
    placeAmenities: [],
    placeAccessibilityFeatures: [],
  });
  console.log('locationDescriptionInput:', locationDescriptionInput);
  const [selectedRestroomFacilities, setSelectedRestroomFacilities] = useState([]);

  const onSelectRestroomFacility = () => {
    // * selecting a facility
    setSelectedRestroomFacilities((prev) => {
      return [...prev];
    });
    // * deselecting a facility
  };

  const onBlurFloorField = () => {
    if (!floorInput) {
      setIsFloorInputErrorMessageVisible(true);
    } else {
      setIsFloorInputErrorMessageVisible(false);
    }
  };

  // const onBlurLocationDescriptionField = () => {
  //   if (!locationDescriptionInput) {
  //     setIsLocationDescriptionErrorMessageVisible(true);
  //   } else {
  //     setIsLocationDescriptionErrorMessageVisible(false);
  //   }
  // };

  return (
    <Screen style={styles.screen_wrapper}>
      <ScrollView style={styles.scroll_view_wrapper}>
        <Heading title={'Restroom location info'} />
        <TextField
          label={'Which floor is it on?'}
          labelType={isFloorInputErrorMessageVisible ? 'label_red' : 'label'}
          isRequiredField
          placeholder={'e.g. 2F'}
          value={floorInput}
          showErrorMessage={isFloorInputErrorMessageVisible}
          errorMessage={'Please enter which floor the restroom is on'}
          onChangeText={setFloorInput}
          onBlur={onBlurFloorField}
        />
        <TextField
          label={'Where is it located?'}
          placeholder={'e.g. near the booths, in the back, etc.'}
          value={locationDescriptionInput}
          showErrorMessage={isLocationDescriptionErrorMessageVisible}
          onChangeText={setLocationDescriptionInput}
        />
        <Label
          title={'Restroom facilities (select all that apply)'}
          // textType={isPlaceCategoryErrorMessageVisible ? 'label_red' : 'label'}
          isRequiredField
        />
        {TEMP_GENDERS_AND_CATEGORIES.map((genderCategoryPair) => {
          const { gender, category } = genderCategoryPair;
          return <RestroomFacilityItem key={gender + category} gender={gender} category={category} />;
        })}
        {/* <RestroomFacilityItem gender={'mens'} category={'public'} />
        <RestroomFacilityItem gender={'mens'} category={'private'} />
        <RestroomFacilityItem gender={'womens'} category={'public'} />
        <RestroomFacilityItem gender={'womens'} category={'private'} />
        <RestroomFacilityItem gender={'unisex'} category={'public'} />
        <RestroomFacilityItem gender={'unisex'} category={'private'} /> */}
      </ScrollView>
      <TwoButtons
        titleLeftButton={'Cancel'}
        titleRightButton={'Next'}
        // onPressLeftButton={}
        onPressRightButton={() => navigation.navigate(routes.ADD_MEDIA)}
      />
    </Screen>
  );
};

interface RestroomFacilityItemProps {
  gender: 'mens' | 'womens' | 'unisex';
  category: 'public' | 'private';
}

const RestroomFacilityItem = ({ gender, category }: RestroomFacilityItemProps) => {
  const [isSelected, setIsSelected] = useState<boolean>(false);
  console.log('RestroomFacilityItem', isSelected);

  const getGenderText = () => {
    switch (gender) {
      case 'mens':
        return "Men's";
      case 'womens':
        return "Women's";
      case 'unisex':
        return 'Unisex';
      default: // do nothing
        break;
    }
  };

  const toggleSelection = () => {
    setIsSelected(!isSelected);
  };

  return (
    <>
      <Pressable
        onPress={toggleSelection}
        style={[
          styles.restroom_facility_item_wrapper,
          { backgroundColor: isSelected ? colors.PRIMARY : colors.LIGHT_GRAY },
        ]}
      >
        <Text style={[styles.restroom_facility_gender_text, styles[`text_${gender}`]]}>{getGenderText()}</Text>
        <Text>{category} restroom</Text>
      </Pressable>
      {isSelected && (
        <View>
          <Button
            title={'Add details'}
            buttonType={'text'}
            iconRight={'add'}
            // onPress={toggleAdditionalChecklistModalVisibility}
            buttonStyle={{
              marginBottom: 24,
              // marginRight: 16,
              alignSelf: 'flex-end',
              // marginTop: 32,
              // marginHorizontal: 16,
            }}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  // * AddRestroomLocationInfoScreen
  screen_wrapper: {
    borderColor: 'red',
    borderWidth: 1,
  },
  scroll_view_wrapper: {
    borderColor: 'blue',
    borderWidth: 1,
  },

  // * RestroomFacilityItem
  restroom_facility_item_wrapper: {
    flexDirection: 'row',
    marginBottom: 8,
    padding: 16,
    borderColor: colors.GRAY_LINE_1,
    borderWidth: 1,
  },
  restroom_facility_gender_text: {
    marginRight: 4,
  },
  text_mens: {
    color: fontColors.BLUE,
  },
  text_womens: {
    color: fontColors.DANGER,
  },
  text_unisex: {
    color: fontColors.PURPLE,
  },
});

export default AddRestroomLocationInfoScreen;

const TEMP_RESTROOM_FACILITY = {
  gender: '',
  category: '',
  features: {
    entrances: {
      isKeyRequired: false,
      isPasscodeRequired: false,
      whereToFindPasscode: '', // ? naming
    },
    urinals: {
      bowlUrinalCount: 0,
      hasTroughUrinal: false,
      hasHandicappedUrinal: false,
      hasLowUrinal: false, // ? hasChildFriendlyUrinal
      hasUrinalPartition: false,
    },
    toilets: {
      standardSeatedToiletCount: 0, // ? standardToiletCount
      accessibleSeatedToiletCount: 0, // ? accessibleToiletCount
      squatToiletCount: 0,
      hasAmbulatoryStall: false,
      hasChildSizedToilet: false, // ? hasChildFriendlyToilet

      toilet_paper: false,
      bidet: false,
      plunger: false,
      seat_cover: false,
      seat_sanitizer: false,
      baby_keep: false,
    },
    handwashing: {
      faucetCount: 0,
      hasHandicappedSink: false,
      hasLowSink: false, // ? hasChildFriendlySink

      step_stool: false,
      mirror: false,
      soap: false,
      hand_dryer: false,
      paper_towel: false,
      waste_receptacle: false,
    },
    showers: {
      hasStandardShower: false,
      hasAccessibleShower: false,
      hasShowerPartition: false,
    },
    others: {
      baby_changing_station: false,
      adult_changing_station: false,
      sanitary_disposal: false,
      sharps_disposal: false,
      attendant: false,
    },
    problems: {
      restroom: {
        has_no_light: false,
        is_slipper: false,
      },
      urinal: {},
      toilet: {
        partition: {
          toiletWithoutPartitionCount: 0,
          other: '',
        },
        door: {
          toiletWithFaultyLockCount: 0,
          toiletWithNoDoorCount: 0,
          toiletWithDoorCurtainCount: 0,
          other: '',
        },
        seat: {
          toiletWithNoSeatCount: 0,
          toiletWithBrokenSeatCount: 0,
          other: '',
        },
      },
      handwashing: {},
    },
  },
};
