import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@atoms';
import { RestroomGenderAndFeature } from '@types';

interface RestroomFeatureIconListProps {
  restroomFeatures: RestroomGenderAndFeature[];
}

const RestroomFeatureIconList = ({ restroomFeatures }: RestroomFeatureIconListProps) => {
  if (restroomFeatures.length === 0) {
    return <Text>-</Text>;
  }

  return (
    <View style={styles.restroom_feature_icon_list_wrapper}>
      {restroomFeatures.map((restroomFeature, index, array) => {
        const { gender, feature } = restroomFeature;
        const iconName = feature === 'accessible' ? `${gender}_${feature}` : gender;
        const prevFeature = array[index - 1];
        const isFirstFeature = index === 0;
        const isNewGender = gender !== prevFeature?.gender;
        return (
          <Icon
            key={`${gender}${feature}`}
            icon={`gender_${iconName}_min_width`}
            isSquare={false}
            iconStyle={[styles.gender_icon, !isFirstFeature && isNewGender && styles.new_gender_icon]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  restroom_feature_icon_list_wrapper: {
    // flex: 1, // ! delete
    flexDirection: 'row',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  gender_icon: {
    // height: 20,
    marginRight: 4,
  },
  new_gender_icon: {
    marginLeft: 4,
  },
});

export default RestroomFeatureIconList;
