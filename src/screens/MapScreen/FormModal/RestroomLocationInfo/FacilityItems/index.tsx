import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Label } from '@components';
import FacilityItem from './FacilityItem';

const TEMP_GENDERS_AND_CATEGORIES = [
  { gender: 'mens', category: 'public' },
  { gender: 'mens', category: 'private' },
  { gender: 'womens', category: 'public' },
  { gender: 'womens', category: 'private' },
  { gender: 'unisex', category: 'public' },
  { gender: 'unisex', category: 'private' },
];

interface FacilityItemsProps {
  restroomLocations: any;
  setRestroomLocations: any;
}

const FacilityItems = ({ restroomLocations, setRestroomLocations }: FacilityItemsProps) => {
  const [currentRestroomLocationIndex, setCurrentRestroomLocationIndex] = useState(0);

  // ! messy
  const onPressItem = (gender: string, category: string) => {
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
    <>
      <Label
        title={'Restroom facilities (select all that apply)'}
        // textType={isPlaceCategoryErrorMessageVisible ? 'label_red' : 'label'}
        isRequiredField
      />
      {TEMP_GENDERS_AND_CATEGORIES.map((genderCategoryPair) => {
        const { gender, category } = genderCategoryPair;
        return (
          <FacilityItem
            key={gender + category}
            gender={gender}
            category={category}
            isSelected={restroomLocations[currentRestroomLocationIndex].restroomFacilities.some(
              (facility) => facility.gender === gender && facility.category === category,
            )}
            onPress={() => onPressItem(gender, category)}
          />
        );
      })}
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
});

export default FacilityItems;
