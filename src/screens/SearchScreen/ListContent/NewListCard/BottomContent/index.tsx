import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Heading, Icon, Text } from '@components';
import { fontColors, icons } from '@constants';

interface BottomContentProps {
  placeName: string;
  // locationDescriptor?: string;
  coordinatesInfo: any;
  rating?: number;
  restroomFeatures: any;
}

const BottomContent = ({
  placeName,
  // locationDescriptor,
  coordinatesInfo,
  rating,
  restroomFeatures,
}: BottomContentProps) => {
  const getRatingIconAndColor = () => {
    if (rating >= 4) {
      return ['satisfied', 'GREEN'];
    } else if (rating >= 3) {
      return ['neutral', 'ORANGE'];
    } else {
      return ['dissatisfied', 'DANGER'];
    }
  };

  return (
    <View style={styles.bottom_content_wrapper}>
      <View style={styles.title_and_ratings_wrapper}>
        <Heading
          text={placeName}
          // text={locationDescriptor ? `${placeName} - ${locationDescriptor}` : placeName}
          textType={'heading_small'}
          style={styles.title_text}
        />
        <View style={styles.ratings_outer_wrapper}>
          <View style={styles.ratings_inner_wrapper}>
            <Image source={icons[`rating_${getRatingIconAndColor()[0]}`]} style={styles.rating_icon} />
            <Text style={[styles.rating_number, { color: fontColors[getRatingIconAndColor()[1]] }]}>
              {rating?.toFixed(1)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.restroom_features_and_distance_wrapper}>
        <View style={styles.restroom_features_wrapper}>
          {restroomFeatures.map((feature, index, array) => {
            const { gender, type } = feature;
            const iconName = type === 'accessible' ? `${gender}_${type}` : gender;
            const prevFeature = array[index - 1];
            const isFirstFeature = index === 0;
            const isNewGender = gender !== prevFeature?.gender;
            return (
              <Icon
                key={`${gender}${type}`}
                icon={`gender_${iconName}_min_width`}
                isSquare={false}
                iconStyle={[styles.gender_icon, !isFirstFeature && isNewGender && styles.new_gender_icon]}
              />
              // <Image
              //   key={`${gender}${type}`}
              //   source={icons[iconName]}
              //   style={[styles.gender_icon, !isFirstFeature && isNewGender && styles.new_gender_icon]}
              // />
            );
          })}
        </View>
        <Text type={'body'} style={styles.distance_text}>
          87m
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bottom_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  title_and_ratings_wrapper: {
    flexDirection: 'row',
  },
  title_text: {
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  ratings_outer_wrapper: {
    marginLeft: 8,
  },
  ratings_inner_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating_icon: {
    marginRight: 4,
  },
  rating_number: {
    fontWeight: 'bold',
  },
  restroom_features_and_distance_wrapper: {
    flexDirection: 'row',
    marginTop: 12,
  },
  restroom_features_wrapper: {
    flex: 1,
    flexDirection: 'row',
    marginRight: 8,
  },
  gender_icon: {
    // height: 20,
    marginRight: 4,
  },
  new_gender_icon: {
    marginLeft: 4,
  },
  distance_text: {
    alignSelf: 'flex-end',
  },
});

export default BottomContent;
