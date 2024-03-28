import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { IconButton, Text } from '@atoms';
import { RestroomFeatureIconList } from '@molecules';
import { colors } from '@constants';
import { RestroomInput } from '@types';
import { getLocationRestroomFeatures } from '@utils';
import TempLoadingImage from '@images/rectangle_gray.png';
import TempNoImage from '@images/no_image.png';

interface FormLocationItemProps {
  description: string;
  imageUrl: string;
  restrooms: RestroomInput[];
  isDisabled?: boolean;
  onPress: () => void;
  onPressDelete: () => void;
  onLongPress?: () => void;
}

const FormLocationItem = ({
  description,
  imageUrl,
  restrooms,
  isDisabled = false,
  onPress,
  onPressDelete,
  onLongPress,
}: FormLocationItemProps) => {
  // console.log('FormLocationItem:', description);

  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => {
        return [styles.location_item_wrapper, pressed && styles.location_item_overlay];
      }}
    >
      <Image
        source={imageUrl ? { uri: imageUrl } : TempNoImage} // location imageUrl is not required for public_restroom instances
        defaultSource={TempLoadingImage}
        style={styles.location_image}
      />
      <View style={styles.description_and_restroom_features_wrapper}>
        <Text numberOfLines={2} style={styles.description_text}>
          {description}
        </Text>
        <IconButton icon={'clear'} buttonType={'text'} onPress={onPressDelete} pressableStyle={styles.delete_button} />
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
  location_item_overlay: {
    opacity: 0.3,
  },
  location_image: {
    height: 130,
    width: 130,
  },
  description_and_restroom_features_wrapper: {
    flex: 1,
    padding: 16,
  },
  description_text: {
    // flex: 1,
    marginRight: 36, // (IconButton width: 48 + right: 4) - padding: 16
    marginBottom: 8,
  },
  delete_button: {
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 1,
  },
});

export default FormLocationItem;
