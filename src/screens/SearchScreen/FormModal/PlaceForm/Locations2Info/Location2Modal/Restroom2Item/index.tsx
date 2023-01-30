import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, Icon, Text } from '@components';
import { Gender, RestroomType } from '@types';
import { colors } from '@constants';

// todo (not important): solve CSS problem where long 'gender and type' text requires two lines when 'AddInfo' button is shown

type Restroom2ItemProps = {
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
};

const Restroom2Item = ({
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
}: Restroom2ItemProps) => {
  // console.log('📍Restroom2Item gender:', gender);
  // console.log('📍Restroom2Item type:', type);
  // console.log('Restroom2Item isSelected:', isSelected);
  // console.log('Restroom2Item imageCount:', imageCount);
  // console.log('Restroom2Item roomCount:', roomCount);
  // console.log('Restroom2Item urinalStandardCount:', urinalStandardCount);
  // console.log('Restroom2Item hasUrinalStandard:', hasUrinalStandard);
  // console.log('Restroom2Item hasUrinalTrough:', hasUrinalTrough);
  // console.log('Restroom2Item toiletStandardCount:', toiletStandardCount);
  // console.log('Restroom2Item hasToiletStandard:', hasToiletStandard);
  // console.log('Restroom2Item toiletAccessibleCount:', toiletAccessibleCount);
  // console.log('Restroom2Item hasToiletAccessible:', hasToiletAccessible);
  const hasImages = imageCount > 0;
  const hasRoom = roomCount > 0;
  const hasInfo =
    hasImages || hasRoom || hasUrinalStandard || hasUrinalTrough || hasToiletStandard || hasToiletAccessible;

  return (
    <>
      <Pressable onPress={onPress} style={styles.restroom_item_wrapper}>
        <Icon icon={'gray_square'} iconStyle={{ tintColor: isSelected ? 'red' : null }} />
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
            onPress={onPressAddEditInfo}
            buttonStyle={styles.add_info_button}
          />
        )}
      </Pressable>
      {hasInfo && (
        <View style={styles.added_info_wrapper}>
          {hasImages && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'gray_square'} iconStyle={styles.feature_icon} />
              {/* <Text>{imageCount} images</Text> */}
              {imageCount > 0 && <Text style={styles.count_text}>{imageCount}</Text>}
            </View>
          )}
          {hasRoom && (
            <View style={styles.feature_icon_and_count_wrapper}>
              <Icon icon={'gray_square'} iconStyle={styles.feature_icon} />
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
    // marginRight: 4,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  count_text: {
    marginLeft: 4,
  },
});

export default Restroom2Item;
