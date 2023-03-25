import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { IconButton, Text } from '@atoms';
import { RestroomFeatureIconList } from '@molecules';
import { colors } from '@constants';
import { RestroomInput } from '@types';
import { getLocationRestroomFeatures } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';
import TempDefaultImage from '@images/poopee_button.png';

interface LocationItemProps {
  description: string;
  imageUrl: string;
  restrooms: RestroomInput[];
  isDisabled?: boolean;
  onPress: any;
  onPressDelete: any;
  onLongPress?: any;
}

const LocationItem = ({
  description,
  imageUrl,
  restrooms,
  isDisabled = false,
  onPress,
  onPressDelete,
  onLongPress,
}: LocationItemProps) => {
  // console.log('LocationItem:', description);

  return (
    <Pressable disabled={isDisabled} onPress={onPress} onLongPress={onLongPress} style={styles.location_item_wrapper}>
      <Image
        source={imageUrl ? { uri: imageUrl } : TempDefaultImage} // location imageUrl is not required for public_restroom instances
        defaultSource={TempLoadingImage}
        style={styles.location_image}
      />
      <View style={styles.description_and_restroom_features_wrapper}>
        <Text numberOfLines={2} style={styles.description_text}>
          {description}
        </Text>
        <IconButton icon={'clear'} buttonType={'text'} onPress={onPressDelete} buttonStyle={styles.clear_button} />
        <RestroomFeatureIconList restroomFeatures={getLocationRestroomFeatures(restrooms)} />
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
});

export default LocationItem;
