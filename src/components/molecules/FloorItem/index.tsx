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
  const { t } = useTranslation();

  return (
    <Pressable
      key={floorCode}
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
              wrapperStyle={styles.badge_wrapper}
            />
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
    borderBottomWidth: 1,
  },
  floor_item_pressed: {
    opacity: 0.4,
  },

  top_content_wrapper: {
    flexDirection: 'row',
  },
  floor_name_label_wrapper: {
    width: 60, // ! temp value
    marginRight: 8, // todo: change value to 16?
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

  restroom_feature_icons_wrapper: {
    flex: 1,
    justifyContent: 'center',
  },

  bottom_content_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  bottom_badges_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge_wrapper: {
    backgroundColor: colors.GRAY_LINE_1,
  },
});

export default FloorItem;
