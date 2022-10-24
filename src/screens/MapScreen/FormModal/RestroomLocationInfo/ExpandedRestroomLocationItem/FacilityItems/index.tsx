import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Label } from '@components';
import FacilityItem from './FacilityItem';

type GendersAndCategories = {
  gender: 'mens' | 'womens' | 'unisex';
  category: 'public' | 'private';
}[];

const TEMP_GENDERS_AND_CATEGORIES: GendersAndCategories = [
  { gender: 'mens', category: 'public' },
  { gender: 'mens', category: 'private' },
  { gender: 'womens', category: 'public' },
  { gender: 'womens', category: 'private' },
  { gender: 'unisex', category: 'public' },
  { gender: 'unisex', category: 'private' },
];

interface FacilityItemsProps {
  currentFacilities: any;
  locationIndex: number;
  updateRestroomLocationInfo: (locationIndex: number, name: string, value: any) => void;
}

const FacilityItems = ({ currentFacilities, locationIndex, updateRestroomLocationInfo }: FacilityItemsProps) => {
  // ! messy
  const onPressItem = (gender: string, category: string) => {
    // * deselecting a facility
    const isAlreadySelected = currentFacilities.some((facility) => {
      // console.log('❌ facility:', facility);
      return facility.gender === gender && facility.category === category;
    });
    if (isAlreadySelected) {
      // console.log('ALREADY EXISTS');
      const updatedRestroomFacilities = currentFacilities.filter((facility) => {
        return !(facility.gender === gender && facility.category === category);
      });
      updateRestroomLocationInfo(locationIndex, 'restroomFacilities', updatedRestroomFacilities);
    }
    // * selecting a facility
    else {
      // console.log('👍 adding to selectedRestroomFacilities:');
      const newRestroomFacility = {
        gender, // 'male' | 'female' | 'unisex' // ! male vs. mens
        category, // 'public' | 'private' // ! facilityType vs. category
        generalInfo: {
          isKeyRequired: false,
          isPasscodeRequired: false,
          whereToFindPasscode: '', // ? naming
          features: [], // 'shower_standard', 'shower_accessible', 'baby_changing_station', 'adult_changing_station', 'sanitary_disposal', 'sharps_disposal', 'attendant'
          problems: [], // { problemType: 'no_light', updatedDate: '0000-00-00T00:00:00Z' }, { problemType: 'slippery', updatedDate: '0000-00-00T00:00:00Z' }
        },
        fixturesInfo: {
          urinal: {
            standardCount: 0, // ! standardCount vs. bowlCount
            hasTroughUrinal: false, // ? move to features?
            hasHandicappedUrinal: false, // ? move to features?
            hasChildFriendlyUrinal: false, // ? move to features?
            features: [], // 'urinal_partition'
            problems: [],
          },
          toilet: {
            standardCount: 0, // ! standardSeatedToiletCount
            accessibleCount: 0, // ! accessibleSeatedToiletCount
            squatCount: 0, // ! squatToiletCount
            hasAmbulatoryStall: false, // ? move to features?
            hasChildFriendlyToilet: false, // ? move to features?
            features: [], // 'toilet_paper', 'bidet', 'plunger', 'seat_cover', 'seat_sanitizer', 'baby_keep'
            problems: [
              // { problemType: 'toilet_without_partition', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
              // { problemType: 'toilet_with_faulty_lock', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
              // { problemType: 'toilet_with_no_door', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
              // { problemType: 'toilet_with_door_curtain', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
              // { problemType: 'toilet_with_no_seat', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
              // { problemType: 'toilet_with_broken_seat', count: 0, updatedDate: '0000-00-00T00:00:00Z' },
            ],
          },
          sink: {
            faucetCount: 0,
            hasHandicappedSink: false,
            hasChildFriendlySink: false,
            features: [], // 'step_stool', 'mirror', 'soap', 'hand_dryer', 'paper_towel', 'waste_receptacle'
            problems: [],
          },
        },
      };
      const updatedRestroomFacilities = [...currentFacilities, newRestroomFacility];
      updateRestroomLocationInfo(locationIndex, 'restroomFacilities', updatedRestroomFacilities);
    }
  };

  return (
    <>
      <Label
        title={'Restroom facilities (select all that apply)'}
        isRequiredField
        // isRedText={isPlaceCategoryErrorMessageVisible}
        wrapperStyle={styles.label_wrapper}
      />
      {TEMP_GENDERS_AND_CATEGORIES.map((genderCategoryPair) => {
        const { gender, category } = genderCategoryPair;
        const facilityIndex = currentFacilities.findIndex(
          (facility) => facility.gender === gender && facility.category === category,
        );
        return (
          <FacilityItem
            key={gender + category}
            gender={gender}
            category={category}
            isSelected={currentFacilities.some(
              (facility) => facility.gender === gender && facility.category === category,
            )}
            locationIndex={locationIndex}
            currentFacilities={currentFacilities}
            facilityInfo={currentFacilities[facilityIndex]}
            facilityIndex={facilityIndex}
            updateRestroomLocationInfo={updateRestroomLocationInfo}
            onPress={() => onPressItem(gender, category)}
          />
        );
      })}
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {},
  label_wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
});

export default FacilityItems;
