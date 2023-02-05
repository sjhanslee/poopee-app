import React, { useState } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { IconButton, Text } from '@atoms';
import { Gender, RestroomFeature } from '@types';
import { colors, defaultStyles } from '@constants';
import { getPlaceFullName } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';
import TempDefaultImage from '@images/poopee_button.png';

// ! COMPONENT NOT USED AT THE MOMENT
// todo: find out if MapCard can be implemented inside MapView Callout component

type MapCardProps = {
  place: any;
};

const MapCard = ({ place }: MapCardProps) => {
  const { name, areaName, mainImageUrl, restroomImages, restroomFeatures } = place;
  // console.log('MapCard place:', JSON.stringify(place, null, 2));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const placeName = getPlaceFullName(name, areaName);
  const images = [{ gender: '', type: '', floorCode: '', url: mainImageUrl }, ...restroomImages];
  const currentImageUrl = images[currentImageIndex].url;
  // console.log('currentImageUrl:', currentImageUrl);
  // console.log('images:', JSON.stringify(images, null, 2));

  const goToPreviousImage = () => {
    setCurrentImageIndex((prevIndex) => prevIndex - 1);
  };

  const goToNextImage = () => {
    setCurrentImageIndex((prevIndex) => prevIndex + 1);
  };

  const onPressPreviousImage = () => {
    console.log('onPressPreviousImage:');
    goToPreviousImage();
  };

  const onPressNextImage = () => {
    console.log('onPressNextImage:');
    goToNextImage();
  };

  const onPressRestroomFeature = (gender: Gender, feature: RestroomFeature) => {
    console.log('onPressRestroomFeature:', gender, feature);
  };

  return (
    <View onStartShouldSetResponder={() => true} style={styles.map_card_wrapper}>
      <View style={{ flexDirection: 'row', borderColor: 'blue', borderWidth: 5 }}>
        {restroomFeatures.map((restroomFeature) => {
          const { gender, feature } = restroomFeature;
          const iconName = feature === 'accessible' ? `${gender}_${feature}` : gender;
          return (
            <IconButton
              key={`${gender}_${feature}`}
              icon={`gender_${iconName}`}
              buttonType={'text'}
              // isDisabled={currentImageIndex === 0}
              showColorChange
              onPress={() => onPressRestroomFeature(gender, feature)}
              iconStyle={{
                tintColor: gender === 'male' ? colors.BLUE : gender === 'female' ? colors.DANGER : colors.PURPLE,
              }}
              buttonStyle={{
                backgroundColor: colors.WHITE,
                ...defaultStyles.shadow_dark,
              }}
            />
          );
        })}
      </View>
      <ImageBackground
        source={mainImageUrl ? { uri: currentImageUrl } : TempDefaultImage}
        defaultSource={TempLoadingImage}
        resizeMode={'cover'}
        imageStyle={styles.image}
        style={styles.image_wrapper}
        // style={styles.image_wrapper}
      >
        {/* <Text>{placeName}</Text> */}
        <View style={styles.previous_and_next_image_buttons_wrapper}>
          <IconButton
            icon={'chevron_left'}
            isDisabled={currentImageIndex === 0}
            showColorChange
            onPress={onPressPreviousImage}
          />
          <IconButton
            icon={'chevron_right'}
            isDisabled={currentImageIndex === images.length - 1}
            showColorChange
            onPress={onPressNextImage}
          />
        </View>
      </ImageBackground>
      <View style={styles.bottom_content_wrapper}>
        <Text numberOfLines={2}>{placeName}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  map_card_wrapper: {
    width: 200,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  image_wrapper: {
    height: 150,
    padding: 8,
    // borderColor: 'purple',
    // borderWidth: 1,
  },
  image: {
    // borderColor: 'pink',
    // borderWidth: 1,
  },
  previous_and_next_image_buttons_wrapper: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // borderColor: 'blue',
    // borderWidth: 2,
  },

  bottom_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

export default MapCard;
