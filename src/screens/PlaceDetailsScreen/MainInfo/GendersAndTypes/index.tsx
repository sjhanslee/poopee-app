import React from 'react';
import { StyleSheet, View } from 'react-native';
import GenderAndTypeIcon from './GenderAndTypeIcon';

const TEMP_GENDERS_AND_TYPES = [
  { gender: 'male', type: 'standard' },
  { gender: 'male', type: 'accessible' },
  { gender: 'female', type: 'standard' },
  { gender: 'female', type: 'accessible' },
  { gender: 'unisex', type: 'standard' },
  { gender: 'unisex', type: 'accessible' },
];

type GendersAndTypesProps = {
  restroomFeatures: any;
};

const GendersAndTypes = ({ restroomFeatures }: GendersAndTypesProps) => {
  return (
    <View style={styles.genders_and_types_wrapper}>
      {TEMP_GENDERS_AND_TYPES.map((genderTypePair) => {
        const { gender, type } = genderTypePair;
        const iconName = type === 'accessible' ? `${gender}_${type}` : gender;
        const isPresent = restroomFeatures.some((feature) => feature.gender === gender && feature.type === type);
        return (
          <GenderAndTypeIcon key={`${gender}${type}`} icon={`gender_${iconName}_min_width`} isPresent={isPresent} />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  genders_and_types_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    // justifyContent: 'space-around',
    // justifyContent: 'space-between',
    // borderColor: 'black',
    // borderWidth: 1,
  },
});

export default GendersAndTypes;
