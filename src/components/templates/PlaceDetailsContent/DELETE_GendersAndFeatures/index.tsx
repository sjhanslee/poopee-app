import React from 'react';
import { StyleSheet, View } from 'react-native';
import GenderAndFeatureIcon from './GenderAndFeatureIcon';

const TEMP_GENDERS_AND_FEATURES = [
  { gender: 'male', feature: 'standard' },
  { gender: 'male', feature: 'accessible' },
  { gender: 'female', feature: 'standard' },
  { gender: 'female', feature: 'accessible' },
  { gender: 'unisex', feature: 'standard' },
  { gender: 'unisex', feature: 'accessible' },
];

type GendersAndFeaturesProps = {
  restroomFeatures: any;
};

const GendersAndFeatures = ({ restroomFeatures }: GendersAndFeaturesProps) => {
  return (
    <View style={styles.genders_and_types_wrapper}>
      {TEMP_GENDERS_AND_FEATURES.map((genderFeaturePair) => {
        const { gender, feature } = genderFeaturePair;
        const iconName = feature === 'accessible' ? `${gender}_${feature}` : gender;
        const isPresent = restroomFeatures.some(
          (restroomFeature) => restroomFeature.gender === gender && restroomFeature.feature === feature,
        );
        return (
          <GenderAndFeatureIcon
            key={`${gender}${feature}`}
            icon={`gender_${iconName}_min_width`}
            isPresent={isPresent}
          />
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

export default GendersAndFeatures;
