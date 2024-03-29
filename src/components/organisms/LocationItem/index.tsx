import React from 'react';
import { ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import RestroomItem from '../RestroomItem';
import { Label } from '@atoms';
import { RestroomSuggestion } from '@types';
import { colors, fontColors } from '@constants';
import TempLoadingImage from '@images/rectangle_gray.png';

// todo: make sure red underline in "onPress={() => onPressRestroom(genderAndRestroomType)}" is gone by the time React Navigation-related typescript is applied

const IMAGE_HEIGHT = 200;

interface LocationItemProps {
  placeId: string;
  floorId: string;
  location: any; // todo: update type
  restroomSuggestions?: RestroomSuggestion[];
  isAdmin?: boolean;
  keepExpanded?: boolean;
  onPressImage: (images: string[], initialIndex: number) => void;
}

const LocationItem: React.FC<LocationItemProps> = ({
  placeId,
  floorId,
  location,
  restroomSuggestions,
  isAdmin = false,
  keepExpanded = false,
  onPressImage,
}) => {
  const { _id: locationId, description, imageUrls, restrooms } = location;
  const locationImageUrl = imageUrls[0];

  return (
    <View style={styles.location_item_wrapper}>
      <Pressable
        onPress={onPressImage}
        style={({ pressed }) => {
          return pressed ? styles.image_pressed : null;
        }}
      >
        <ImageBackground
          source={{ uri: locationImageUrl }}
          defaultSource={TempLoadingImage}
          resizeMode={'cover'}
          imageStyle={styles.image}
          style={styles.image_wrapper}
        >
          <Label
            text={description}
            textType={'label_small'}
            hasShadow
            numberOfLines={3}
            color={fontColors.WHITE}
            wrapperStyle={styles.description_text}
          />
        </ImageBackground>
      </Pressable>
      <RestroomItem
        placeId={placeId}
        floorId={floorId}
        locationId={locationId}
        restrooms={restrooms}
        restroomSuggestions={restroomSuggestions}
        keepExpanded={
          keepExpanded &&
          restrooms.every((restroom, index, array) => {
            return restroom.gender === array[0].gender;
          })
        }
        isAdmin={isAdmin}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  location_item_wrapper: {
    backgroundColor: colors.WHITE,
    borderColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
    overflow: 'hidden',
  },

  image_pressed: {
    opacity: 0.7,
  },
  image: {
    flex: 1,
    height: '100%',
  },
  image_wrapper: {
    height: IMAGE_HEIGHT,
  },

  description_text: {
    flex: 1,
    alignItems: 'flex-end',
    marginTop: 8,
    marginHorizontal: 8,
    marginBottom: 8,
  },
});

export default LocationItem;
