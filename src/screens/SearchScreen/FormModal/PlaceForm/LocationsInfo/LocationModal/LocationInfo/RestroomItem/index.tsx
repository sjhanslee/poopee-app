import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, Icon, Text } from '@components';
import { colors } from '@constants';

// todo: should be able to tell that a user has added info for a certain restroom (show added fixture icons, fixture count, etc.)
// todo: solve CSS problem where long 'gender and type' text requires two lines when 'AddInfo' button is shown

type RestroomItemProps = {
  gender: 'male' | 'female' | 'unisex';
  type: 'shared' | 'private';
  isSelected: boolean;
  imageCount: number;
  roomCount: number;
  standardUrinalCount: number;
  hasAddedStandardUrinal: boolean;
  hasAddedTroughUrinal: boolean;
  standardToiletCount: number;
  hasAddedStandardToilet: boolean;
  accessibleToiletCount: number;
  hasAddedAccessibleToilet: boolean;
  // squatToiletCount: number;
  onPressRestroomItem: () => void;
  onPressAddRestroomInfo: () => void;
};

const RestroomItem = ({
  gender,
  type,
  isSelected,
  imageCount,
  roomCount,
  standardUrinalCount,
  hasAddedStandardUrinal,
  hasAddedTroughUrinal,
  standardToiletCount,
  hasAddedStandardToilet,
  accessibleToiletCount,
  hasAddedAccessibleToilet,
  // squatToiletCount,
  onPressRestroomItem,
  onPressAddRestroomInfo,
}: RestroomItemProps) => {
  const hasAddedImages = imageCount > 0;
  const hasAddedRoom = roomCount > 0;
  const hasAddedInfo =
    hasAddedImages ||
    hasAddedRoom ||
    hasAddedStandardUrinal ||
    hasAddedTroughUrinal ||
    hasAddedStandardToilet ||
    hasAddedAccessibleToilet;

  return (
    <>
      <Pressable onPress={onPressRestroomItem} style={styles.restroom_item_wrapper}>
        <Icon icon={'gray_square'} iconStyle={{ tintColor: isSelected ? 'red' : null }} />
        <Icon icon={`gender_${gender}`} iconStyle={styles.gender_icon} />
        <Text style={styles.gender_and_type_text}>{`${
          gender === 'male' ? "Men's" : gender === 'female' ? "Women's" : 'Unisex'
        } ${type}`}</Text>
        {/* } ${type} restroom`}</Text> */}
        {isSelected && (
          <Button
            text={hasAddedInfo ? 'Edit info' : 'Add info'}
            iconRight={'chevron_right'}
            buttonType={'text'}
            onPress={onPressAddRestroomInfo}
            buttonStyle={styles.add_info_button}
          />
        )}
      </Pressable>
      {hasAddedInfo && (
        <View style={styles.added_info_wrapper}>
          {hasAddedImages && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'gray_square'} iconStyle={styles.feature_icon} />
              {/* <Text>{imageCount} images</Text> */}
              <Text>{imageCount}</Text>
            </View>
          )}
          {hasAddedRoom && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'gray_square'} iconStyle={styles.feature_icon} />
              {/* <Text>{roomCount} rooms</Text> */}
              <Text>{roomCount}</Text>
            </View>
          )}
          {hasAddedStandardUrinal && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'urinal_standard'} iconStyle={styles.feature_icon} />
              <Text>{standardUrinalCount}</Text>
            </View>
          )}
          {hasAddedTroughUrinal && <Icon icon={'urinal_trough'} iconStyle={styles.feature_icon} />}
          {hasAddedStandardToilet && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'toilet_standard'} iconStyle={styles.feature_icon} />
              <Text>{standardToiletCount}</Text>
            </View>
          )}
          {hasAddedAccessibleToilet && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'toilet_accessible'} iconStyle={styles.feature_icon} />
              <Text>{accessibleToiletCount}</Text>
            </View>
          )}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  restroom_item_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56, // AddInfo button height: 40 (42 on my iPhone 7), paddingTop: 8, paddingBottom: 8,
    paddingLeft: 16,
    borderTopColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    // borderBottomColor: colors.GRAY_LINE_1,
    // borderBottomWidth: 1,
  },
  gender_icon: {
    marginHorizontal: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  gender_and_type_text: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  add_info_button: {
    height: '100%',
    // borderColor: 'red',
    // borderWidth: 1,
  },

  added_info_wrapper: {
    flexDirection: 'row',
    // marginBottom: 16,
    // paddingHorizontal: 16,
    // paddingLeft: 48,
    paddingLeft: 80,
    paddingRight: 16,
    paddingVertical: 12,
    // borderColor: 'black',
    // borderWidth: 1,
    backgroundColor: colors.WHITE,
  },
  feature_icon_and_count_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  feature_icon: {
    marginRight: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

export default RestroomItem;
