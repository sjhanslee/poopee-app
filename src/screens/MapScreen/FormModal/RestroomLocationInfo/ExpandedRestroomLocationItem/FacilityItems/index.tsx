import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Label } from '@components';
import FacilityItem from './FacilityItem';

type GendersAndFacilityTypes = {
  gender: 'mens' | 'womens' | 'unisex';
  facilityType: 'public' | 'private';
}[];

const TEMP_GENDERS_AND_FACILITY_TYPES: GendersAndFacilityTypes = [
  { gender: 'mens', facilityType: 'public' },
  { gender: 'mens', facilityType: 'private' },
  { gender: 'womens', facilityType: 'public' },
  { gender: 'womens', facilityType: 'private' },
  { gender: 'unisex', facilityType: 'public' },
  { gender: 'unisex', facilityType: 'private' },
];

interface FacilityItemsProps {
  currentFacilities: any;
  locationIndex: number;
  updateRestroomLocationInfo: (locationIndex: number, name: string, value: any) => void;
}

const FacilityItems = ({ currentFacilities, locationIndex, updateRestroomLocationInfo }: FacilityItemsProps) => {
  // ! messy
  const onPressItem = (gender: string, facilityType: string) => {
    // * deselecting a facility
    const isAlreadySelected = currentFacilities.some((facility) => {
      // console.log('❌ facility:', facility);
      return facility.gender === gender && facility.facilityType === facilityType;
    });
    if (isAlreadySelected) {
      // console.log('ALREADY EXISTS');
      const updatedRestroomFacilities = currentFacilities.filter((facility) => {
        return !(facility.gender === gender && facility.facilityType === facilityType);
      });
      updateRestroomLocationInfo(locationIndex, 'restroomFacilities', updatedRestroomFacilities);
    }
    // * selecting a facility
    else {
      // console.log('👍 adding to selectedRestroomFacilities:');
      const newRestroomFacility = {
        gender, // 'male' | 'female' | 'unisex' // ! male vs. mens
        facilityType, // 'public' | 'private'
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
      {TEMP_GENDERS_AND_FACILITY_TYPES.map((genderFacilityTypePair) => {
        const { gender, facilityType } = genderFacilityTypePair;
        const facilityIndex = currentFacilities.findIndex(
          (facility) => facility.gender === gender && facility.facilityType === facilityType,
        );
        return (
          <FacilityItem
            key={gender + facilityType}
            gender={gender}
            facilityType={facilityType}
            isSelected={currentFacilities.some(
              (facility) => facility.gender === gender && facility.facilityType === facilityType,
            )}
            locationIndex={locationIndex}
            currentFacilities={currentFacilities}
            facilityInfo={currentFacilities[facilityIndex]}
            facilityIndex={facilityIndex}
            updateRestroomLocationInfo={updateRestroomLocationInfo}
            onPress={() => onPressItem(gender, facilityType)}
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
