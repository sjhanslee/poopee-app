import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Icon, IconButton, Text } from '@components';
import { colors } from '@constants';
import TempDefaultImage from '@images/gray_rectangle.png';

type LocationItemProps = {
  description: string;
  imageUri: string;
  restrooms: any;
  onPress: any;
  onPressDelete: any;
};

const LocationItem = ({ description, imageUri, restrooms, onPress, onPressDelete }: LocationItemProps) => {
  // console.log('LocationItem:', description);

  // todo: fetch restroomFeatures via GraphQL (this is unnecessary code)
  // * get a list of icons related to gender and feature (male_standard, male_accessible, male_baby_changing_station, etc.)
  const getFeatureIcons = () => {
    const icons: string[] = [];
    restrooms.forEach((restroom) => {
      const { gender, type, urinal, toilet } = restroom;
      const isPrivateRestroom = type === 'private';
      const isNewGender = !icons.includes(`${gender}_standard`);

      // for private restroom
      if (isPrivateRestroom) {
        const hasStandardFixtures = urinal.hasStandardUrinal || toilet.hasStandardToilet;
        if (isNewGender && hasStandardFixtures) {
          icons.push(`${gender}_standard`);
        }
        const hasAccessibleFixtures = toilet.hasAccessibleToilet;
        if (hasAccessibleFixtures && !icons.includes(`${gender}_accessible`)) {
          icons.push(`${gender}_accessible`);
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          icons.push(`${gender}_standard`);
        }
        // todo: add baby changing station-related code
      }
      // for shared restroom
      else {
        const hasStandardFixtures = urinal.standardCount > 0 || toilet.standardCount > 0;
        if (isNewGender && hasStandardFixtures) {
          icons.push(`${gender}_standard`);
        }
        const hasAccessibleFixtures = toilet.accessibleCount > 0;
        if (hasAccessibleFixtures && !icons.includes(`${gender}_accessible`)) {
          icons.push(`${gender}_accessible`);
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          icons.push(`${gender}_standard`);
        }
        // todo: add baby changing station-related code
      }
    });
    // console.log('icons:', icons);
    return icons;
  };
  return (
    <Pressable onPress={onPress} style={styles.location_item_wrapper}>
      <Image source={{ uri: imageUri }} defaultSource={TempDefaultImage} style={styles.location_image} />
      <View style={styles.description_and_restroom_features_wrapper}>
        <Text numberOfLines={2} style={styles.description_text}>
          {description}
        </Text>
        <IconButton icon={'clear'} buttonType={'text'} onPress={onPressDelete} buttonStyle={styles.clear_button} />
        <View style={styles.feature_icons_wrapper}>
          {getFeatureIcons().map((icon, index, array) => {
            const gender = icon.split('_')[0];
            const featureType = icon.split('_')[1]; // 'standard' || 'accessible' || 'baby_changing_station'
            const iconName = featureType === 'standard' ? gender : icon; // todo: just rename gender_male icon to gender_male_standard and I won't need this code anymore
            const prevIcon = array[index - 1];
            const isFirstIcon = index === 0;
            const isNewGender = gender !== prevIcon?.split('_')[0];
            return (
              <Icon
                key={icon}
                icon={`gender_${iconName}_min_width`}
                isSquare={false}
                iconStyle={[styles.gender_icon, !isFirstIcon && isNewGender && styles.new_gender_icon]}
              />
            );
          })}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  location_item_wrapper: {
    flexDirection: 'row',
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  location_image: {
    height: 130,
    width: 130,
  },
  description_and_restroom_features_wrapper: {
    flex: 1,
    padding: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  description_text: {
    // flex: 1,
    marginRight: 36, // (IconButton width: 48 + right: 4) - padding: 16
    marginBottom: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  clear_button: {
    position: 'absolute',
    top: 4,
    right: 4,
    // borderColor: 'blue',
    // borderWidth: 1,
    zIndex: 1,
  },
  feature_icons_wrapper: {
    flexDirection: 'row',
    // borderColor: 'orange',
    // borderWidth: 1,
  },
  gender_icon: {
    marginRight: 4,
    // borderColor: 'black',
    // borderWidth: 1,
  },
  new_gender_icon: {
    marginLeft: 4,
  },
});

export default LocationItem;
