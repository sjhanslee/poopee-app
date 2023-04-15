import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, Icon, Text } from '@atoms';
import { Gender, RestroomType } from '@types';
import { colors } from '@constants';

// todo (not important): solve CSS problem where long 'gender and type' text requires two lines when 'AddInfo' button is shown

interface RestroomItemProps {
  gender: Gender;
  type: RestroomType;
  isSelected: boolean;
  imageCount: number;
  roomCount: number;
  urinalStandardCount: number;
  hasUrinalStandard: boolean;
  hasUrinalTrough: boolean;
  toiletStandardCount: number;
  hasToiletStandard: boolean;
  toiletAccessibleCount: number;
  hasToiletAccessible: boolean;
  // toiletSquatCount: number;
  onPress: () => void;
  onPressAddEditInfo: () => void;
}

const RestroomItem = ({
  gender,
  type,
  isSelected = false,
  imageCount = 0,
  roomCount = 0,
  urinalStandardCount = 0,
  hasUrinalStandard = false,
  hasUrinalTrough = false,
  toiletStandardCount = 0,
  hasToiletStandard = false,
  toiletAccessibleCount = 0,
  hasToiletAccessible = false,
  // toiletSquatCount = 0,
  onPress,
  onPressAddEditInfo,
}: RestroomItemProps) => {
  // console.log('===========================');
  // console.log('gender:', gender, 'type', type);
  // console.log('===========================');
  // console.log('imageCount:', imageCount);
  // console.log('roomCount:', roomCount);
  // console.log('urinalStandardCount:', urinalStandardCount);
  // console.log('hasUrinalStandard:', hasUrinalStandard);
  // console.log('hasUrinalTrough:', hasUrinalTrough);
  // console.log('toiletStandardCount:', toiletStandardCount);
  // console.log('hasToiletStandard:', hasToiletStandard);
  // console.log('toiletAccessibleCount:', toiletAccessibleCount);
  // console.log('hasToiletAccessible:', hasToiletAccessible);
  const hasImages = imageCount > 0;
  const hasRoom = roomCount > 0;
  const hasInfo =
    hasImages || hasRoom || hasUrinalStandard || hasUrinalTrough || hasToiletStandard || hasToiletAccessible;

  return (
    <>
      <Pressable onPress={onPress} style={styles.restroom_item_wrapper}>
        <Icon icon={isSelected ? 'check_box_filled' : 'check_box_empty'} iconStyle={styles.check_box_icon} />
        <Icon icon={`gender_${gender}`} iconStyle={styles.gender_icon} />
        <Text style={styles.gender_and_type_text}>{`${
          gender === 'male' ? "Men's" : gender === 'female' ? "Women's" : 'Unisex'
        } ${type}`}</Text>
        {/* } ${type} restroom`}</Text> */}
        {isSelected && (
          <Button
            // text={hasInfo ? 'Edit info' : 'Add info'}
            text={`${hasInfo ? 'Edit' : 'Add'} info`}
            iconRight={'chevron_right'}
            buttonType={'text'}
            hideColorChange
            onPress={onPressAddEditInfo}
            buttonStyle={styles.add_info_button}
          />
        )}
      </Pressable>
      {hasInfo && (
        <View style={styles.added_info_wrapper}>
          {hasImages && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'camera'} iconStyle={styles.feature_icon} />
              {/* <Text>{imageCount} images</Text> */}
              {imageCount > 0 && <Text style={styles.count_text}>{imageCount}</Text>}
            </View>
          )}
          {hasRoom && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'door'} iconStyle={styles.feature_icon} />
              {/* <Text>{roomCount} rooms</Text> */}
              {roomCount > 0 && <Text style={styles.count_text}>{roomCount}</Text>}
            </View>
          )}
          {hasUrinalStandard && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'urinal_standard'} iconStyle={styles.feature_icon} />
              {urinalStandardCount > 0 && <Text style={styles.count_text}>{urinalStandardCount}</Text>}
            </View>
          )}
          {hasUrinalTrough && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'urinal_trough'} iconStyle={styles.feature_icon} />
            </View>
          )}
          {hasToiletStandard && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'toilet_standard'} iconStyle={styles.feature_icon} />
              {toiletStandardCount > 0 && <Text style={styles.count_text}>{toiletStandardCount}</Text>}
            </View>
          )}
          {hasToiletAccessible && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'toilet_accessible'} iconStyle={styles.feature_icon} />
              {toiletAccessibleCount > 0 && <Text style={styles.count_text}>{toiletAccessibleCount}</Text>}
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
  check_box_icon: {
    tintColor: colors.DARK_GRAY,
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
    marginRight: 12, // was 8
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  feature_icon: {
    // marginRight: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  count_text: {
    marginLeft: 2, // was 4
  },
});

export default RestroomItem;
