import React, { useEffect, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { Badge, Divider, Heading, Icon, Text } from '@atoms';
// import TopContent from './TopContent';
// import BottomContent from './BottomContent';
import { colors, defaultStyles, isIos } from '@constants';
import { getPlaceFullName } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';

// todo: install momentjs and calculate time since submission (sec, min, hour, days, weeks, years ago)
// todo: just delete SubmissionCard and reuse ListCard in the future (after MVP)

type SubmissionCardProps = {
  place: any;
  distanceText: string;
  onPress: any;
};

const SubmissionCard = ({ place, distanceText, onPress }: SubmissionCardProps) => {
  const [images, setImages] = useState([]);

  const {
    _id, // ! not needed
    reviewState, // ! not needed
    name,
    areaName,
    generalCategory,
    specificCategory,
    coordinates, // ! not needed
    // imageUrls,// ! not needed -> same image as mainImageUrl
    mainImageUrl,
    restroomImages, // ! WIP by Josh
    imageCount,
    restroomFeatures,
    locationCount,
    itemCount,
    createdAt,
    updatedAt,
  } = place;

  useEffect(() => {
    const mainImage = { gender: '', floorCode: '', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomImages];
    // console.log('cardImages:', JSON.stringify(cardImages, null, 2));
    // console.log('SubmissionCard', createdAt, updatedAt);
    setImages(cardImages);
  }, []);

  return (
    <Pressable onPress={onPress} style={styles.card_wrapper}>
      <View
        style={
          {
            // borderColor: 'blue',
            // borderWidth: 5,
          }
        }
      >
        {images.length <= 1 && (
          <Image
            source={{ uri: mainImageUrl }}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            style={styles.full_width_image}
          />
        )}
        {images.length > 1 && (
          <FlatList
            data={images}
            renderItem={({ item }) => {
              const { gender, floorCode, url } = item;
              return (
                <Pressable
                  onStartShouldSetResponder={() => true}
                  onPress={onPress}
                  // style={{ borderColor: 'yellow', borderWidth: 5 }}
                >
                  <ImageBackground
                    source={{ uri: url }}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    imageStyle={styles.image}
                    style={styles.image_wrapper}
                  >
                    {gender.length > 0 && (
                      <View style={styles.restroom_image_text_wrapper}>
                        <Text>
                          {gender} shared/private restroom ({floorCode})
                        </Text>
                      </View>
                    )}
                  </ImageBackground>
                </Pressable>
              );
            }}
            ItemSeparatorComponent={() => (
              <Pressable
                onStartShouldSetResponder={() => true}
                onPress={onPress}
                // style={{ borderColor: 'black', borderWidth: 5 }}
              >
                <Divider isTransparent isVertical thicknessLevel={'thin'} />
              </Pressable>
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontal_scrollable_images_wrapper}
          />
        )}
        <View pointerEvents={'none'} style={styles.floating_badges_wrapper}>
          {/* <Badge text={specificCategory || generalCategory} isFloating wrapperStyle={styles.floating_badge} /> */}
          <Badge text={`${locationCount} locations`} isFloating wrapperStyle={styles.floating_badge} />
          <Badge text={`${imageCount} photos`} isFloating wrapperStyle={styles.floating_badge} />
          <Badge text={`${itemCount} items`} isFloating wrapperStyle={styles.floating_badge} />
        </View>
      </View>

      <View style={styles.bottom_content_wrapper}>
        <Heading
          text={getPlaceFullName(name, areaName)}
          textType={'heading_small'}
          // style={{ borderColor: 'black', borderWidth: 2 }}
        />

        <View style={styles.restroom_features_and_distance_wrapper}>
          <View style={styles.restroom_features_wrapper}>
            {restroomFeatures.map((restroomFeature, index, array) => {
              const { gender, feature } = restroomFeature;
              const iconName = feature === 'accessible' ? `${gender}_${feature}` : gender;
              const prevFeature = array[index - 1];
              const isFirstFeature = index === 0;
              const isNewGender = gender !== prevFeature?.gender;
              return (
                <Icon
                  key={`${gender}${feature}`}
                  icon={`gender_${iconName}_min_width`}
                  isSquare={false}
                  iconStyle={[styles.gender_icon, !isFirstFeature && isNewGender && styles.new_gender_icon]}
                />
              );
            })}
          </View>
          <Text type={'body'} style={styles.distance_text}>
            {distanceText}
          </Text>
        </View>

        <Text
        // style={{ borderColor: 'black', borderWidth: 2 }}
        >
          {updatedAt}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card_wrapper: {
    backgroundColor: colors.WHITE,
    overflow: isIos ? 'visible' : 'hidden', // ?
    ...defaultStyles.shadow_light, // ?
  },

  full_width_image: {
    // height: 150,
    height: 50, // ! temp
    // borderColor: 'red',
    // borderWidth: 2,
  },
  horizontal_scrollable_images_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  image_wrapper: {
    width: 300,
    // height: 150,
    height: 50, // ! temp
    padding: 8,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  image: {
    // borderColor: 'green',
    // borderWidth: 5,
  },
  restroom_image_text_wrapper: {
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: 4,
    backgroundColor: colors.WHITE,
  },
  floating_badges_wrapper: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    // borderColor: 'red',
    // borderWidth: 10,
  },
  floating_badge: {
    marginRight: 10,
  },

  bottom_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    // borderColor: 'green',
    // borderWidth: 5,
  },
  restroom_features_and_distance_wrapper: {
    flexDirection: 'row',
    marginVertical: 12,
    // borderColor: 'red',
    // borderWidth: 2,
  },
  restroom_features_wrapper: {
    flex: 1,
    flexDirection: 'row',
    marginRight: 8,
    // borderColor: 'orange',
    // borderWidth: 2,
  },
  gender_icon: {
    // height: 20,
    marginRight: 4,
    // borderColor: 'yellow',
    // borderWidth: 2,
  },
  new_gender_icon: {
    marginLeft: 4,
    // borderColor: 'green',
    // borderWidth: 2,
  },
  distance_text: {
    alignSelf: 'flex-end',
    // borderColor: 'blue',
    // borderWidth: 2,
  },
});

export default SubmissionCard;
