import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import RestItem from '../RestItem';
import { Icon, Label } from '@atoms';
import { RestroomFeatureIconList } from '@molecules';
import { Gender, RestroomSuggestion, RestroomType } from '@types';
import { colors, defaultStyles } from '@constants';
import { getLocationRestroomFeatures } from '@utils';
import TempLoadingImage from '@images/rectangle_gray.png';

// todo: rename component to LocationItem
// todo: make sure red underline in "onPress={() => onPressRestroom(genderAndRestroomType)}" is gone by the time React Navigation-related typescript is applied

interface LocItemProps {
  placeId: string;
  floorId: string;
  location: any; // todo: update type
  restroomSuggestions?: RestroomSuggestion[];
  isSelected: boolean;
  isSingleLocation: boolean; // * need this to hide chevron icons and disable Pressable with onPressItem
  isAdmin?: boolean;
  // todo: get rid of isSingleLocation prop and just use location.description === 'single_location'?? (but edge case is that description MIGHT not be 'single_location')
  onPress: () => void;
  onPressImage: (images: string[], initialIndex: number) => void;
}

const LocItem: React.FC<LocItemProps> = ({
  placeId,
  floorId,
  location,
  restroomSuggestions,
  isSelected,
  isSingleLocation,
  isAdmin = false,
  onPress,
  onPressImage,
}) => {
  const [selectedRestroom, setSelectedRestroom] = useState<string | null>(null); // * 'male_shared' | 'male_private' | 'female_shared' | 'female_private' | 'unisex_shared' | 'unisex_private' | null

  const { _id: locationId, description, imageUrls, restrooms } = location;
  const locationImageUrl = imageUrls[0];

  const onPressItem = () => {
    setSelectedRestroom(null);
    onPress();
  };

  // * when pressing restroom item ('male_shared', 'male_private', 'female_shared', 'female_private', 'unisex_shared', OR 'unisex_private')
  const onPressRestroom = (restroom: `${Gender}_${RestroomType}`) => {
    if (restroom !== selectedRestroom) {
      setSelectedRestroom(restroom); // * select
    } else {
      setSelectedRestroom(null); // * deselect
    }
  };

  return (
    <View style={styles.location_item_wrapper}>
      <Pressable
        onPress={onPressImage}
        style={({ pressed }) => {
          return pressed ? styles.image_pressed : null;
        }}
      >
        <Image
          source={{ uri: locationImageUrl }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          style={styles.image}
        />
        {!isSelected && !isSingleLocation && (
          <View style={styles.restroom_feature_icon_list_wrapper}>
            <RestroomFeatureIconList restroomFeatures={getLocationRestroomFeatures(restrooms)} />
          </View>
        )}
      </Pressable>

      <Pressable
        disabled={isSingleLocation}
        // onPress={onPress}
        onPress={onPressItem}
        style={({ pressed }) => {
          return [
            styles.description_text_and_chevron_icon_wrapper,
            pressed && styles.description_text_and_chevron_icon_wrapper_pressed,
          ];
        }}
        // style={styles.description_text_and_chevron_icon_wrapper}
      >
        <Label text={description} textType={'label_small'} numberOfLines={3} wrapperStyle={styles.description_text} />
        {!isSingleLocation && (
          <Icon
            icon={isSelected ? 'chevron_up' : 'chevron_down'}
            color={colors.DARK_GRAY}
            iconStyle={styles.chevron_icon}
          />
        )}
      </Pressable>

      {(isSelected || isSingleLocation) && (
        <>
          {restrooms.map((restroom, index, array) => {
            const { _id, gender, type, imageUrls, roomCount, toilet, urinal } = restroom; // todo: delete _id here, a pending place doesn't have _id yet (TypeError: property is not configurable)
            const genderAndRestroomType = `${gender}_${type}`;
            const suggestedEdits = restroomSuggestions?.filter((suggestion) => {
              return suggestion.restroom.gender === gender && suggestion.restroom.type === type;
            });
            return (
              <RestItem
                key={genderAndRestroomType}
                placeId={placeId}
                floorId={floorId}
                locationId={locationId}
                restroom={restroom}
                suggestedEdits={suggestedEdits}
                // isSelected={array.length === 1 || genderAndRestroomType === selectedRestroom}
                isSelected={genderAndRestroomType === selectedRestroom}
                isOnlyRestroom={array.length === 1}
                isAdmin={isAdmin}
                onPress={() => onPressRestroom(genderAndRestroomType)} // todo: make sure red underline is gone by the time React Navigation-related typescript is applied
              />
            );
          })}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  location_item_wrapper: {
    backgroundColor: colors.WHITE,
    // ...defaultStyles.shadow_light,
    // borderColor: 'green',
    // borderWidth: 5,
  },

  image_pressed: {
    // opacity: 0.7,
  },
  image: {
    height: 150,
  },
  restroom_feature_icon_list_wrapper: {
    position: 'absolute',
    bottom: 0,
    padding: 8,
    backgroundColor: '#ffffffbd', // ! temp
    borderTopRightRadius: 20,
  },

  // todo: rename
  description_text_and_chevron_icon_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  description_text_and_chevron_icon_wrapper_pressed: {
    opacity: 0.25,
  },
  description_text: {
    flex: 1,
    marginRight: 16,
  },
  chevron_icon: {},
});

export default LocItem;
