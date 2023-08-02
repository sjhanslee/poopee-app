import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Badge, Button, Icon, IconButton, Label, Text } from '@atoms';
import RestroomFeatureIconList from '../RestroomFeatureIconList';
import { RestroomGenderAndFeature } from '@types';
import { colors, fontColors } from '@constants';
import { useTranslation } from '@hooks';

// todo: add 'reviewed' logic

interface FloorItemProps {
  floorCode: string;
  order: number;
  floorMapImageUrl?: string;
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
  floorMapImageUrl,
  restroomFeatures,
  locationCount,
  isViewOnly = false,
  isAdminMode = false,
  onPress,
  onPressFloorCode,
  onPressDelete,
  onLongPress,
}: FloorItemProps) => {
  // console.log('FloorItem floorMapImageUrl:', floorMapImageUrl);
  const { t } = useTranslation();
  // console.log('🙎‍♂️ FloorItem restroomFeatures:', JSON.stringify(restroomFeatures, null, 2));

  return (
    <Pressable
      key={floorCode}
      // disabled={isViewOnly} // ! temp commented out for MVP (design will have to change in future)
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => {
        const showOpacityChange = pressed && !isAdminMode;
        return [styles.floor_item, showOpacityChange && styles.floor_item_pressed];
      }}
    >
      <View style={styles.top_content_wrapper}>
        {isViewOnly && !isAdminMode ? (
          <Label
            text={t(`floors_abbreviation.${floorCode}`)}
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
        <View style={styles.restroom_feature_icons_wrapper}>
          <RestroomFeatureIconList restroomFeatures={restroomFeatures} />
        </View>
        {locationCount > 0 && (
          <View style={styles.location_icon_and_count_wrapper}>
            <Icon icon={'marker'} iconStyle={styles.location_icon} />
            {/* <Label text={locationCount.toString()} /> */}
            <Text>{locationCount}</Text>
          </View>
        )}
        {floorMapImageUrl && <Icon icon={'map'} iconStyle={{ marginLeft: 4 }} />}
      </View>

      {isAdminMode && (
        <View style={styles.bottom_content_wrapper}>
          <View style={styles.bottom_badges_wrapper}>
            <Badge
              text={t('floors_overview.order') + ': ' + order}
              // text={`Order: ${order}`}
              wrapperStyle={styles.badge_wrapper}
            />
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
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderColor: colors.GRAY_LINE_1,
    borderTopWidth: 1,
    borderBottomWidth: 1, // ! temp?
  },
  floor_item_pressed: {
    opacity: 0.4,
  },

  top_content_wrapper: {
    flexDirection: 'row',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  floor_name_label_wrapper: {
    width: 60, // ! temp value
    // width: 70, // ! temp value
    // alignSelf: 'center',
    marginRight: 8, // todo: change value to 16?
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  floor_name_button_wrapper: {
    marginRight: 8,
  },
  location_icon_and_count_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  location_icon: {
    marginRight: 4,
    tintColor: colors.LIGHT_GRAY,
  },

  restroom_feature_icons_wrapper: {
    flex: 1,
    // flexWrap: 'wrap',
    justifyContent: 'center',
    // borderColor: 'green',
    // borderWidth: 1,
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
