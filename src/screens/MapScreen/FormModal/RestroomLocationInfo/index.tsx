import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Heading, Label, Text, TextField } from '@components';
import RestroomFacilityItem from './RestroomFacilityItem';
import { DEVICE_WIDTH } from '@constants';

const TEMP_GENDERS_AND_CATEGORIES = [
  { gender: 'mens', category: 'public' },
  { gender: 'mens', category: 'private' },
  { gender: 'womens', category: 'public' },
  { gender: 'womens', category: 'private' },
  { gender: 'unisex', category: 'public' },
  { gender: 'unisex', category: 'private' },
];

interface RestroomLocationInfoProps {
  restroomLocations: any;
  setRestroomLocations: any;
  restroomLocationFloorRef: any;
  restroomLocationDescriptionRef: any;
}

const RestroomLocationInfo = ({
  restroomLocations,
  setRestroomLocations,
  restroomLocationFloorRef,
  restroomLocationDescriptionRef,
}: RestroomLocationInfoProps) => {
  const [currentRestroomLocationIndex, setCurrentRestroomLocationIndex] = useState(0);

  // ! messy
  const onPressFacilityItem = (gender, category) => {
    // * deselecting a facility
    if (
      restroomLocations[currentRestroomLocationIndex].restroomFacilities.some((facility) => {
        console.log('❌ facility:', facility);
        return facility.gender === gender && facility.category === category;
      })
    ) {
      console.log('ALREADY EXISTS');
      const updatedRestroomFacilities = restroomLocations[currentRestroomLocationIndex].restroomFacilities.filter(
        (facility) => {
          return !(facility.gender === gender && facility.category === category);
        },
      );
      setRestroomLocations((prevRestroomLocations) => {
        return [
          { ...prevRestroomLocations[currentRestroomLocationIndex], restroomFacilities: updatedRestroomFacilities },
        ];
      });
    }
    // * selecting a facility
    else {
      console.log('👍 adding to selectedRestroomFacilities:');
      setRestroomLocations((prevRestroomLocations) => {
        return [
          {
            ...prevRestroomLocations[currentRestroomLocationIndex],
            restroomFacilities: [
              ...prevRestroomLocations[currentRestroomLocationIndex].restroomFacilities,
              {
                gender, // 'male' | 'female' | 'unisex' // ! male vs. mens
                category, // 'public' | 'private' // ! facilityType vs. category
                generalInfo: {
                  isKeyRequired: false,
                  isPasscodeRequired: false,
                  whereToFindPasscode: '', // ? naming
                  features: [], // 'shower_standard', 'shower_accessible', 'baby_changing_station', 'adult_changing_station', 'sanitary_disposal', 'sharps_disposal', 'attendant'
                  problemsInfo: {}, // 'no_light', 'slippery'
                  problems: [], // { title: 'no_light', updatedDate: '0000-00-00T00:00:00Z' }, { title: 'slippery', updatedDate: '0000-00-00T00:00:00Z' }
                },
                fixturesInfo: {
                  urinal: {
                    standardCount: 0, // ! standardCount vs. bowlCount
                    hasTroughUrinal: false, // ? move to features?
                    hasHandicappedUrinal: false, // ? move to features?
                    hasChildFriendlyUrinal: false, // ? move to features?
                    features: [], // 'urinal_partition'
                    problemsInfo: {
                      // partition: {
                      //   toiletWithoutPartitionCount: 0,
                      //   other: '',
                      // },
                      // door: {
                      //   toiletWithFaultyLockCount: 0,
                      //   toiletWithNoDoorCount: 0,
                      //   toiletWithDoorCurtainCount: 0,
                      //   other: '',
                      // },
                      // seat: {
                      //   toiletWithNoSeatCount: 0,
                      //   toiletWithBrokenSeatCount: 0,
                      //   other: '',
                      // },
                    },
                    problems: [],
                  },
                  toilet: {
                    standardCount: 0, // ! standardSeatedToiletCount
                    accessibleCount: 0, // ! accessibleSeatedToiletCount
                    squatCount: 0, // ! squatToiletCount
                    hasAmbulatoryStall: false, // ? move to features?
                    hasChildFriendlyToilet: false, // ? move to features?
                    features: [], // 'toilet_paper', 'bidet', 'plunger', 'seat_cover', 'seat_sanitizer', 'baby_keep'
                    problemsInfo: {},
                    problems: [],
                  },
                  sink: {
                    faucetCount: 0,
                    hasHandicappedSink: false,
                    hasChildFriendlySink: false,
                    features: [], // 'step_stool', 'mirror', 'soap', 'hand_dryer', 'paper_towel', 'waste_receptacle'
                    problemsInfo: {},
                    problems: [],
                  },
                },
              },
            ],
          },
        ];
      });
    }
  };

  return (
    <ScrollView style={styles.vertical_scroll_view_wrapper}>
      <Heading title={'Restroom location info'} />
      <TextField
        ref={restroomLocationFloorRef}
        label={'Which floor is it on?'}
        placeholder={'e.g. 2F'}
        isRequiredField
        errorMessage={'Please enter which floor the restroom is on'}
      />
      <TextField
        ref={restroomLocationDescriptionRef}
        label={'Where is it located?'}
        placeholder={'e.g. near the booths, in the back, etc.'}
      />
      <Label
        title={'Restroom facilities (select all that apply)'}
        // textType={isPlaceCategoryErrorMessageVisible ? 'label_red' : 'label'}
        isRequiredField
      />
      {TEMP_GENDERS_AND_CATEGORIES.map((genderCategoryPair) => {
        const { gender, category } = genderCategoryPair;
        return (
          <RestroomFacilityItem
            key={gender + category}
            gender={gender}
            category={category}
            isSelected={restroomLocations[currentRestroomLocationIndex].restroomFacilities.some(
              (facility) => facility.gender === gender && facility.category === category,
            )}
            onPressFacilityItem={() => onPressFacilityItem(gender, category)}
          />
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scroll_view_wrapper: {
    width: DEVICE_WIDTH,
    borderColor: 'green',
    borderWidth: 1,
  },
});

export default RestroomLocationInfo;
