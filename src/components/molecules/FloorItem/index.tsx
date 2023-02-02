import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Badge, Icon, Label, Text } from '@atoms';
import RestroomFeatureIconList from '../RestroomFeatureIconList';
import { RestroomGenderAndFeature } from '@types';
import { colors, fontColors } from '@constants';

type FloorItemProps = {
  floorCode: string;
  order: number;
  restroomFeatures: RestroomGenderAndFeature[];
  locations: any[];
  isDisabled?: boolean;
  showBottomBadges?: boolean;
  onPress?: () => void;
  onLongPress?: any;
};

const FloorItem = ({
  floorCode,
  order,
  restroomFeatures,
  locations, // ! change to locationCount after Josh fixes restroomFeatures-related code in backend
  isDisabled = false,
  showBottomBadges = false,
  onPress,
  onLongPress,
}: FloorItemProps) => {
  // todo: fetch restroomFeatures via GraphQL (this is unnecessary code)
  // ! delete function after Josh fixes restroomFeatures-related code in backend
  const getFloorFeatureIcons = (locationsInFloor: any) => {
    const icons: string[] = [];
    locationsInFloor.forEach((location) => {
      const { restrooms } = location;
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
    });
    // console.log('getFloorFeatureIcons icons:', floorCode, JSON.stringify(icons, null, 2));
    return icons;
  };

  return (
    <Pressable
      key={floorCode}
      disabled={isDisabled}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.floor_item}
    >
      <View style={styles.top_content_wrapper}>
        <Label
          // text={floorCode}
          text={floorCode === 'floor_2' ? 'dsjfnjfndskjfnj' : floorCode}
          // text={floorCode === 'floor_1' ? '123F' : '2F'}
          textType={'label_large'}
          wrapperStyle={styles.floor_name_label_wrapper}
        />

        {locations.length > 0 && (
          <View style={styles.location_icon_and_count_wrapper}>
            <Icon icon={'gray_square'} iconStyle={styles.location_icon} />
            {/* <Label text={locations.length.toString()} /> */}
            <Text>{locations.length}</Text>
          </View>
        )}
        {/* {locations.length > 0 && (
          <View style={styles.floor_location_count_wrapper}>
            <Icon icon={'map'} iconStyle={styles.marker_icon} />
            <Text style={styles.floor_location_count_text}>{locations.length}</Text>
          </View>
        )} */}

        {/* <View style={styles.restroom_feature_icons_wrapper}>
          <RestroomFeatureIconList restroomFeatures={restroomFeatures} />
        </View> */}
        <View style={styles.temp_restroom_feature_icons_wrapper}>
          {getFloorFeatureIcons(locations).map((icon, index, array) => {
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

      {showBottomBadges && (
        <View style={styles.bottom_badges_wrapper}>
          <Badge text={`Order: ${order}`} wrapperStyle={styles.badge_wrapper} />
          {/* <Badge
          text={'Reviewed'}
          isBoldText
          textStyle={styles.reviewed_text}
          wrapperStyle={[styles.badge_wrapper, styles.reviewed_badge_wrapper]}
        /> */}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  floor_item: {
    padding: 12,
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomWidth: 1, // ! temp?
  },

  top_content_wrapper: {
    flexDirection: 'row',
  },
  floor_name_label_wrapper: {
    width: 100, // ! temp value
    // width: 70, // ! temp value
    // alignSelf: 'center',
    marginRight: 8,
  },
  location_icon_and_count_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location_icon: {
    marginRight: 4,
    tintColor: colors.LIGHT_GRAY,
  },
  // ! delete if unused
  // floor_location_count_wrapper: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   marginRight: 16,
  //   borderColor: 'green',
  //   borderWidth: 1,
  // },
  // marker_icon: {
  //   marginRight: 4,
  //   tintColor: fontColors.MEDIUM_GRAY,
  //   borderColor: 'blue',
  //   borderWidth: 1,
  // },
  // floor_location_count_text: {
  //   minWidth: 20,
  //   color: fontColors.MEDIUM_GRAY,
  //   borderColor: 'blue',
  //   borderWidth: 1,
  // },

  // ! uncomment style after Josh fixes restroomFeatures-related code in backend
  // restroom_feature_icons_wrapper: {
  //   flex: 1,
  //   // flexWrap: 'wrap',
  //   alignItems: 'flex-end',
  //   justifyContent: 'center',
  //   borderColor: 'green',
  //   borderWidth: 5,
  // },
  // ! delete style after Josh fixes restroomFeatures-related code in backend
  temp_restroom_feature_icons_wrapper: {
    flex: 1,
    flexDirection: 'row',
    // flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  gender_icon: {
    marginRight: 4,
  },
  new_gender_icon: {
    marginLeft: 4,
  },

  bottom_badges_wrapper: {
    flexDirection: 'row',
    marginTop: 8,
    borderColor: 'green',
    borderWidth: 1,
  },
  badge_wrapper: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  reviewed_badge_wrapper: {
    marginLeft: 8,
  },
  reviewed_text: {
    color: fontColors.GREEN,
  },
});

export default FloorItem;
