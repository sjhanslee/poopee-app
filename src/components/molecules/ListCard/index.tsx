import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { Badge, Divider, Heading, Text } from '@atoms';
import RestroomFeatureIconList from '../RestroomFeatureIconList';
import { Coordinates, Gender } from '@types';
import { colors, defaultStyles, fontColors, isIos } from '@constants';
import { convertDistanceFormat, getDistance, getPlaceFullName, getPricePoint } from '@utils';
import TempLoadingImage from '@images/gray_rectangle.png';
import TempNoImage from '@images/no_image.png';

// todo: REFACTOR COMPONENT
// todo: refactor distanceInKm, distanceText part where userCoordinates is null
// todo (stretch): zoom in first & last images when bouncing
// todo: make currentTime a global variable
// todo (after MVP): liking/favoriting feature
// todo: find out a way to enable scrolling and pressing for TopContent FlatList without passing 'onPress' prop
// todo (after MVP?): uncomment openStatus and pricePoint-related code when ready
// todo (after MVP): uncomment heart icon button-related code when ready
// todo (after MVP): uncomment ratings-related code and work on implementing ratings
// todo: translate createdAt into text form (sec, min, hour, day, week, year ago)
// todo: install momentjs and calculate time since submission (sec, min, hour, days, weeks, years ago)
// todo: find out why icons load slowly when not setting images as state
// todo: add badges array prop ?

interface ListCardProps {
  place: any;
  userCoordinates: Coordinates | null;
  cardType: 'search_map' | 'search_list' | 'submissions_map' | 'submissions_list'; // ! delete
  onPress: any;
}

const ListCard = ({ place, userCoordinates, cardType, onPress }: ListCardProps) => {
  const {
    // _id, // ! not needed
    // reviewState, // ! not needed
    name,
    areaName,
    generalCategory,
    specificCategory,
    // coordinates, // ! not needed
    // imageUrls, // ! not needed -> same image as mainImageUrl
    mainImageUrl,
    restroomImages,
    imageCount, // ! only in Submissions Screen ListContent
    restroomFeatures,
    locationCount,
    itemCount, // ! only in Submissions Screen ListContent
    // openStatus, // * not in MVP
    // openingHours, // ! delete (replaced with openStatus) * not in MVP
    cheapestItem, // ! only in Search Screen ListContent
    // paymentMethods, // * not in MVP
    // isKeyRequired, // * not in MVP
    // isPasscodeRequired, // * not in MVP
    // rating, // * not in MVP
    // reviewCount, // * not in MVP
    createdAt, // ! WIP by Josh (need to delete previously created places)
    updatedAt,
    // openStatus, // ! delete * newly added // ! need to review related code
    // pricePoint, // ! delete * newly added // ! need to review related code
    // placeName, // ! delete * newly added // ! need to review related code
    // distance, // * newly added in 1/13/2023 -> "200m", "1.5km"
  } = place;
  // console.log('ListCard place:', JSON.stringify(place, null, 2));
  // console.log('ListCard place.cheapestItem:', place.cheapestItem);

  const [images, setImages] = useState([]);
  // const images = useMemo(
  //   () => [{ gender: '', type: '', floorCode: '', url: mainImageUrl }, ...restroomImages],
  //   [mainImageUrl, restroomImages],
  // );
  // console.log('images:', JSON.stringify(images, null, 2));
  // console.log(cardType, name, 'images:', images.length);

  const distanceInKm = useMemo(() => {
    // console.log('USEMEMO 1111');
    if (!userCoordinates) {
      return null;
    }
    return getDistance(
      [userCoordinates.latitude, userCoordinates.longitude],
      [place.coordinates.latitude, place.coordinates.longitude],
    );
  }, [userCoordinates, place.coordinates.latitude, place.coordinates.longitude]);
  // }, [userCoordinates.latitude, userCoordinates.longitude, place.coordinates.latitude, place.coordinates.longitude]);
  // * distance in text form (ex. "100m", "1.4km")
  const distanceText = useMemo(() => {
    // console.log('USEMEMO 2222');
    if (!distanceInKm) {
      return null;
    }
    return convertDistanceFormat(distanceInKm);
  }, [distanceInKm]);

  const isSearchScreenListContent = cardType === 'search_list';
  // const isScreenScreen = cardType === 'search_map' || cardType === 'search_list';
  const isSubmissionsScreen = cardType === 'submissions_map' || cardType === 'submissions_list';
  const isMapContent = cardType === 'search_map' || cardType === 'submissions_map';

  useEffect(() => {
    // console.log('ListCard useEffect');
    const mainImage = { gender: '', type: '', floorCode: '', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomImages];
    setImages(cardImages);
  }, [mainImageUrl, restroomImages]);

  const approvedPlaceBadges = (
    <View pointerEvents={'none'} style={styles.floating_badges_wrapper}>
      <Badge
        text={getPricePoint(cheapestItem)}
        isBoldText
        isFloating
        textStyle={{ color: 'green' }}
        wrapperStyle={[styles.badge, styles.approved_place_badge]}
      />
      <Badge text={specificCategory} isFloating wrapperStyle={[styles.badge, styles.approved_place_badge]} />
      {locationCount > 1 && (
        <Badge
          text={`${locationCount} locations`}
          isFloating
          wrapperStyle={[styles.badge, styles.approved_place_badge]}
        />
      )}
    </View>
  );

  const pendingPlaceBadges = (
    <View pointerEvents={'none'} style={styles.badges_wrapper}>
      <Badge text={`${locationCount} locations`} wrapperStyle={[styles.badge, styles.pending_place_badge]} />
      <Badge text={`${imageCount} photos`} wrapperStyle={[styles.badge, styles.pending_place_badge]} />
      <Badge text={`${itemCount} items`} wrapperStyle={[styles.badge, styles.pending_place_badge]} />
    </View>
  );

  // todo: replace with useTranslation
  const getAbbreviatedGenderText = (gender: Gender) => {
    switch (gender) {
      case 'male':
        return 'M';
      case 'female':
        return 'W';
      case 'unisex':
        return 'Unisex';
      default: // do nothing
        return 'this shouldnt show';
    }
  };

  return (
    <Pressable onPress={onPress} style={[isMapContent ? styles.map_card_wrapper : styles.list_card_wrapper]}>
      <View style={styles.top_content_wrapper}>
        {images.length <= 1 ? (
          // todo: create atom component
          <Image
            source={mainImageUrl ? { uri: mainImageUrl } : TempNoImage}
            // source={{ uri: mainImageUrl }}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            style={[styles.full_width_image, { height: isSearchScreenListContent ? 200 : 150 }]}
            // style={styles.full_width_image}
          />
        ) : (
          <FlatList
            // todo: create molecule component
            data={images}
            renderItem={({ item }) => {
              const { gender, type, floorCode, url } = item;
              return (
                <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                  <ImageBackground
                    source={url ? { uri: url } : TempNoImage}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    imageStyle={styles.scrollable_image}
                    style={[styles.scrollable_image_wrapper, { height: isSearchScreenListContent ? 200 : 150 }]}
                    // style={styles.scrollable_image_wrapper}
                  >
                    {gender.length > 0 && (
                      <View style={styles.restroom_image_text_wrapper}>
                        <Text
                          type={'label'}
                          style={{
                            color:
                              gender === 'male'
                                ? fontColors.BLUE
                                : gender === 'female'
                                ? fontColors.DANGER
                                : gender === 'unisex'
                                ? fontColors.PURPLE
                                : fontColors.LIGHT_GRAY,
                          }}
                        >
                          {getAbbreviatedGenderText(gender)}
                        </Text>
                        {type === 'private' && <Text> {type}</Text>}
                        {floorCode !== 'single_floor' && locationCount > 1 && <Text> ({floorCode})</Text>}
                      </View>
                    )}
                  </ImageBackground>
                </Pressable>
              );
            }}
            ItemSeparatorComponent={() => (
              <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                <Divider isTransparent isVertical thicknessLevel={'thin'} />
              </Pressable>
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontal_scrollable_images_wrapper}
          />
        )}

        {/* <IconButton
          icon={'heart_empty'}
          iconStyle={{ tintColor: colors.GRAY_LINE_1, ...defaultStyles.shadow_dark }}
          // icon={'heart_filled'}
          // iconStyle={{ tintColor: colors.DANGER, ...defaultStyles.shadow_dark }}
          buttonType={'text'}
          iconSize={32}
          buttonStyle={styles.heart_icon_button}
        /> */}

        {/* {renderBadges} */}
        {isSubmissionsScreen ? (
          <View style={styles.restroom_feature_icon_list_wrapper}>
            <RestroomFeatureIconList restroomFeatures={restroomFeatures} />
          </View>
        ) : (
          approvedPlaceBadges
        )}
      </View>

      <View style={styles.bottom_content_wrapper}>
        <View style={styles.title_and_ratings_wrapper}>
          <Heading text={getPlaceFullName(name, areaName)} textType={'heading_small'} />
          {/* <View style={styles.ratings_outer_wrapper}>
          <View style={styles.ratings_inner_wrapper}>
            <Image source={icons[`rating_${getRatingIconAndColor()[0]}`]} style={styles.rating_icon} />
            <Text style={[styles.rating_number, { color: fontColors[getRatingIconAndColor()[1]] }]}>
              {rating?.toFixed(1)}
            </Text>
          </View>
        </View> */}
        </View>

        <View style={styles.restroom_feature_icons_and_distance_wrapper}>
          <View style={styles.restroom_feature_icons_wrapper}>
            {/* <RestroomFeatureIconList restroomFeatures={restroomFeatures} /> */}
            {isSubmissionsScreen ? pendingPlaceBadges : <RestroomFeatureIconList restroomFeatures={restroomFeatures} />}
          </View>
          {distanceText !== null && (
            <Text type={'body'} style={styles.distance_text}>
              {distanceText}
            </Text>
          )}
        </View>

        {isSubmissionsScreen && <Text style={styles.created_date_text}>{updatedAt}</Text>}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  map_card_wrapper: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: colors.WHITE,
    borderRadius: 20,
    ...defaultStyles.shadow_dark,
    overflow: 'hidden',
  },
  list_card_wrapper: {
    backgroundColor: colors.WHITE,
    ...defaultStyles.shadow_light, // ?
    overflow: isIos ? 'visible' : 'hidden', // ?
  },

  // * TOP CONTENT
  top_content_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  full_width_image: {
    width: '100%',
    // height: 1, // ! temp
    // borderColor: 'red',
    // borderWidth: 2,
  },
  horizontal_scrollable_images_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  scrollable_image_wrapper: {
    width: 300,
    // height: 1, // ! temp
    padding: 8, // ! not sure if necessary
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  scrollable_image: {
    // borderColor: 'green',
    // borderWidth: 2,
  },
  restroom_image_text_wrapper: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    paddingVertical: 2,
    paddingHorizontal: 4,
    // backgroundColor: colors.WHITE,
    backgroundColor: '#ffffffd1',
    borderRadius: 5,
  },
  heart_icon_button: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 8,
  },
  restroom_feature_icon_list_wrapper: {
    position: 'absolute',
    bottom: 0,
    padding: 8,
    backgroundColor: '#ffffffbd', // ! temp
    borderTopRightRadius: 20,
  },
  floating_badges_wrapper: {
    position: 'absolute',
    bottom: 8,
    flexDirection: 'row',
    paddingLeft: 8,
    // opacity: 0.8,
  },
  badges_wrapper: {
    flexDirection: 'row',
  },
  badge: {
    marginRight: 10,
  },
  approved_place_badge: {
    backgroundColor: '#ffffffd1',
  },
  pending_place_badge: {
    backgroundColor: colors.GRAY_LINE_1,
  },

  // * BOTTOM CONTENT
  bottom_content_wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  title_and_ratings_wrapper: {
    flexDirection: 'row',
  },
  // * need ratings_outer_wrapper for cases where the place full name is two lines long (need to align ratings to top)
  // ratings_outer_wrapper: {
  //   marginLeft: 8,
  // },
  // ratings_inner_wrapper: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  // },
  // rating_icon: {
  //   marginRight: 4,
  // },
  // rating_number: {
  //   fontWeight: 'bold',
  // },
  restroom_feature_icons_and_distance_wrapper: {
    flexDirection: 'row',
    marginTop: 12,
  },
  restroom_feature_icons_wrapper: {
    flex: 1,
    flexDirection: 'row',
    marginRight: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  distance_text: {
    alignSelf: 'flex-end',
  },

  created_date_text: {
    marginTop: 12,
  },
});

export default ListCard;

{
  /* <Badge
          text={openStatus.toUsersLanguage()}
          isBoldText
          isFloating
          textStyle={{ color: openStatus === 'open' ? fontColors.GREEN : openStatus === 'closed' || openStatus === 'temporarily_closed' ? fontColors.RED : fontColors.ORANGE }}
          wrapperStyle={styles.floating_badge}
          /> */
}
{
  /* <Badge text={pricePoint} isBoldText isFloating wrapperStyle={styles.floating_badge} /> */
}
{
  /* <Badge text={getPricePoint(cheapestItem)} isBoldText isFloating wrapperStyle={styles.floating_badge} /> */
}
{
  /* <Badge text={'Newly added'} isFloating wrapperStyle={styles.floating_badge} /> */
}
{
  /* {isKeyRequired && <Badge text={'🔑'} isFloating textStyle={{ fontSize: 13 }} />} */
}
