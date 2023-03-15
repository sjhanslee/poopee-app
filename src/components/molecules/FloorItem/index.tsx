import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Badge, Button, Icon, IconButton, Label, Text } from '@atoms';
import RestroomFeatureIconList from '../RestroomFeatureIconList';
import { RestroomGenderAndFeature } from '@types';
import { colors, fontColors } from '@constants';

// todo: add 'reviewed' logic

interface FloorItemProps {
  floorCode: string;
  order: number;
  restroomFeatures: RestroomGenderAndFeature[];
  locationCount: number;
  isViewOnly?: boolean;
  isAdminMode?: boolean; // ! need both isViewOnly and isAdminMode for Button styling
  onPress?: () => void;
  onPressFloorCode?: () => void;
  onPressDelete?: () => void;
  onLongPress?: () => void;
}

const FloorItem = ({
  floorCode,
  order,
  restroomFeatures,
  locationCount,
  isViewOnly = false,
  isAdminMode = false,
  onPress,
  onPressFloorCode,
  onPressDelete,
  onLongPress,
}: FloorItemProps) => {
  // console.log('🙎‍♂️ FloorItem restroomFeatures:', JSON.stringify(restroomFeatures, null, 2));

  return (
    <Pressable
      key={floorCode}
      disabled={isViewOnly}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.floor_item}
    >
      <View style={styles.top_content_wrapper}>
        {isViewOnly && !isAdminMode ? (
          <Label
            text={floorCode}
            // text={floorCode === 'floor_2' ? 'dsjfnjfndskjfnj' : floorCode}
            // text={floorCode === 'floor_1' ? '123F' : '2F'}
            textType={'label_large'}
            wrapperStyle={styles.floor_name_label_wrapper}
          />
        ) : (
          <Button
            text={floorCode}
            buttonSizeType={'small'}
            isDisabled={isViewOnly}
            onPress={onPressFloorCode}
            onLongPress={onLongPress}
            buttonStyle={styles.floor_name_button_wrapper}
          />
        )}

        {locationCount > 0 && (
          <View style={styles.location_icon_and_count_wrapper}>
            <Icon icon={'temp_square'} iconStyle={styles.location_icon} />
            {/* <Label text={locationCount.toString()} /> */}
            <Text>{locationCount}</Text>
          </View>
        )}
        {/* {locationCount > 0 && (
          <View style={styles.floor_location_count_wrapper}>
            <Icon icon={'map'} iconStyle={styles.marker_icon} />
            <Text style={styles.floor_location_count_text}>{locationCount}</Text>
          </View>
        )} */}

        <View style={styles.restroom_feature_icons_wrapper}>
          <RestroomFeatureIconList restroomFeatures={restroomFeatures} />
        </View>
      </View>
      {isAdminMode && (
        <View style={styles.bottom_content_wrapper}>
          <View style={styles.bottom_badges_wrapper}>
            <Badge text={`Order: ${order}`} wrapperStyle={styles.badge_wrapper} />
            {/* <Badge
              text={'Reviewed'}
              isBoldText
              textStyle={styles.reviewed_text}
              wrapperStyle={[styles.badge_wrapper, styles.reviewed_badge_wrapper]}
            /> */}
          </View>
          <IconButton
            icon={'clear'}
            buttonType={'text'}
            isDisabled={isViewOnly}
            onPress={onPressDelete}
            onLongPress={onLongPress}
          />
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
    // borderColor: 'green',
    // borderWidth: 1,
  },
  floor_name_label_wrapper: {
    width: 100, // ! temp value
    // width: 70, // ! temp value
    // alignSelf: 'center',
    marginRight: 8,
  },
  floor_name_button_wrapper: {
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
  // ! delete if unused (diff design for floor location count)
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

  restroom_feature_icons_wrapper: {
    flex: 1,
    // flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'center',
    // borderColor: 'green',
    // borderWidth: 5,
  },

  bottom_content_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  bottom_badges_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  badge_wrapper: {
    backgroundColor: colors.GRAY_LINE_1,
  },
  // reviewed_badge_wrapper: {
  //   marginLeft: 8,
  // },
  // reviewed_text: {
  //   color: fontColors.GREEN,
  // },
});

export default FloorItem;
