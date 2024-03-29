import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import IconText from '../IconText';
import RestroomFeatureIconList from '../RestroomFeatureIconList';
import { Badge, Divider, Heading, Label, Text } from '@atoms';
import { Coordinates, OpenStatus } from '@types';
import { colors, fontColors, isIos } from '@constants';
import {
  reformatImperialDistance,
  reformatMetricDistance,
  getDistanceInKmOrMiles,
  getElapsedTime,
  getPlaceFullName,
  getPricePoint,
  getOpenStatus,
} from '@utils';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';
import TempNoImage from '@images/poopee_logo.png';
// import TempNoImage from '@images/no_image.png';

// todo (after MVP): solve aspect ratio-related issue (don't need to do this actually)
// todo: apply translations to distanceText
// todo: rename component to PlaceCard
// todo: REFACTOR COMPONENT
// todo: refactor distanceInKm, distanceText part where userCoordinates is null
// todo (after MVP): liking/favoriting feature
// todo (after MVP): uncomment heart icon button-related code when ready
// todo: find out a way to enable scrolling and pressing for TopContent FlatList without passing 'onPress' prop
// todo (after MVP): uncomment ratings-related code and work on implementing ratings
// todo: install momentjs and calculate time since submission (sec, min, hour, days, weeks, years ago) (don't need to do this actually)
// todo: find out why icons load slowly when not setting images as state
// todo: add badges array prop ?

const IMAGE_HEIGHT_200 = 200;

interface ListCardProps {
  place: any;
  userCoordinates: Coordinates | null;
  isAdmin?: boolean;
  currentTime: string | null;
  onPress: (place: any) => void;
}

const ListCard = ({ place, userCoordinates, isAdmin = false, currentTime, onPress }: ListCardProps) => {
  const { t } = useTranslation();
  const isFocused = useIsFocused();

  const [openStatus, setOpenStatus] = useState<OpenStatus | null>(null);
  const [selectedMeasurementSystem, setSelectedMeasurementSystem] = useState<'metric' | 'imperial' | null>(null);
  // console.log('ListCard place:', JSON.stringify(place, null, 2));
  // console.log('ListCard openStatus:', openStatus);
  // console.log('ListCard selectedMeasurementSystem:', selectedMeasurementSystem);
  // console.log('ListCard isFocused:', isFocused);

  const {
    _id,
    reviewState,
    publishState,
    name,
    areaName,
    // generalCategory, // ! not needed
    specificCategory,
    coordinates: placeCoordinates,
    imageUrls,
    // mainImageUrl, // todo: not needed -> delete in GraphQL query
    restroomImages,
    imageCount, // ! only in Admin Screen ListContent
    restroomFeatures,
    locationCount,
    isFree,
    itemCount, // ! only in Admin Screen ListContent
    openingHours,
    cheapestItem, // ! only in Search Screen ListContent
    paymentOption,
    // accessMethods,
    // rating, // * not in MVP
    // reviewCount, // * not in MVP
    createdAt, // ! WIP by Josh (need to delete previously created places)
    updatedAt,
    // placeName, // ! delete * newly added // ! need to review related code
    // distance, // * newly added in 1/13/2023 -> "200m", "1.5km"
  } = place;

  // array of place main images & restroomImages
  const photos = [
    ...imageUrls.map((imageUrl) => ({ gender: '', type: '', floorCode: '', url: imageUrl })),
    ...restroomImages,
  ];

  // ! delete
  // const images = useMemo(
  //   () => [{ gender: '', type: '', floorCode: '', url: imageUrls[0] }, ...restroomImages],
  //   [imageUrls, restroomImages],
  // );

  const distanceInKmOrMiles = useMemo(() => {
    // console.log('USEMEMO 1111');
    if (!userCoordinates || !selectedMeasurementSystem) {
      return null;
    }
    return getDistanceInKmOrMiles(
      [userCoordinates.latitude, userCoordinates.longitude],
      [placeCoordinates.latitude, placeCoordinates.longitude],
      selectedMeasurementSystem,
    );
  }, [userCoordinates, placeCoordinates.latitude, placeCoordinates.longitude, selectedMeasurementSystem]);
  // }, [userCoordinates.latitude, userCoordinates.longitude, placeCoordinates.latitude, placeCoordinates.longitude]);

  // * distance in text form (ex. "100m", "1.4km")
  const distanceText = useMemo(() => {
    // console.log('USEMEMO 2222');
    if (typeof distanceInKmOrMiles !== 'number') {
      return null;
    }
    if (selectedMeasurementSystem === 'metric') {
      return reformatMetricDistance(distanceInKmOrMiles);
    } else {
      return reformatImperialDistance(distanceInKmOrMiles);
    }
  }, [distanceInKmOrMiles, selectedMeasurementSystem]);

  // const isFree = cheapestItem === undefined || cheapestItem === null || cheapestItem.price === 0;
  const isPendingPlace: boolean = reviewState === 'pending' && publishState === 'pending';
  const isApprovedPlaceWithSuggestedEdits: boolean = reviewState === 'pending' && publishState === 'published';

  const photosFlatListRef = useRef(null);
  // console.log('refreshing:', refreshing);

  // * get stored measurement system ('metric' or 'imperial') in AsyncStorage
  useEffect(() => {
    getStoredMeasurementSystem();
  }, [isFocused]);

  // * get open status text on mount AND also when _id changes for both MapContent and ListContent
  useEffect(() => {
    const result = getOpenStatus(openingHours);
    // console.log('result:', result);
    setOpenStatus(result);
  }, [_id]);

  // * get open status text again when user pulls to refresh
  useEffect(() => {
    // console.log('ListCard useEffect 2 line 1');
    if (openStatus && currentTime) {
      // console.log('ListCard useEffect 2 line 2');
      // console.log(name, 'openStatus:', openStatus);
      // console.log('ListCard getOpenStatusText AGAIN since time changed');
      const result = getOpenStatus(openingHours);
      setOpenStatus(result);
    }
  }, [currentTime]);

  // * scroll photos flat list back to beginning when place id changes
  useEffect(() => {
    photosFlatListRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [_id]);

  const getStoredMeasurementSystem = async () => {
    try {
      const currentlyStoredMeasurementSystem = await AsyncStorage.getItem('measurement_system');
      if (currentlyStoredMeasurementSystem !== null) {
        setSelectedMeasurementSystem(currentlyStoredMeasurementSystem);
      }
    } catch (error) {
      console.warn('getStoredMeasurementSystem error:', error);
    }
  };

  // todo: create utils function
  const getAvailabilityText = () => {
    if (isFree) {
      return t('common.free');
    }
    switch (specificCategory) {
      case 'public_restroom':
        return t('list_card.pay_to_use');
      // case 'public_atrium':
      // case 'public_building':
      // case 'public_library':
      // case 'community_center':
      case 'coffee_shop':
      case 'juice_bar':
      case 'bakery':
      case 'dessert_shop':
      case 'cafe':
      case 'deli':
      case 'food_court':
      case 'fast_food':
      case 'fast_casual':
      case 'casual_dining':
      case 'fine_dining':
      case 'bar':
      case 'department_store':
      case 'shopping_mall':
      case 'discount_store':
      case 'clothing_store':
      case 'bookstore':
      case 'electronics_store':
      case 'convenience_store':
      case 'bodega':
      case 'grocery_store':
      case 'drugstore':
      case 'specialty_store':
      case 'parking_garage':
      case 'movie_theater':
      case 'theater':
      case 'marketplace':
        return t('list_card.for_customers_only');
      case 'airport':
      case 'bus_terminal':
      case 'subway_station':
      case 'train_station':
        return t('list_card.for_passengers_only');
      case 'art_center':
      case 'gallery':
      case 'museum':
      case 'landmark':
        return t('list_card.for_visitors_only');
      case 'commercial_building': // ! iffy
      case 'hotel':
        return t('list_card.for_guests_only');
      case 'educational_building':
        return t('list_card.for_students_and_faculty_only');
      default:
        return;
    }
  };

  return (
    <Pressable onPress={() => onPress(place)} style={styles.list_card_wrapper}>
      <View>
        {photos.length <= 1 ? (
          // todo: create atom component
          <Image
            source={imageUrls[0] ? { uri: imageUrls[0] } : TempNoImage}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            style={styles.full_width_image}
          />
        ) : (
          <FlatList
            // todo: create molecule component
            ref={photosFlatListRef}
            data={photos}
            renderItem={({ item, index }) => {
              const { gender, type, floorCode, url } = item;
              // todo: refactor
              const isPlaceImage: boolean = !gender;
              return (
                <Pressable
                  // onStartShouldSetResponder={() => true} // not sure if necessary anymore. Seems to work without it
                  // onPress={onPress}
                  onPress={() => onPress(place)}
                  style={{ backgroundColor: colors.LIGHTEST_GRAY }}
                >
                  <ImageBackground
                    source={url ? { uri: url } : TempNoImage}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    imageStyle={styles.scrollable_image}
                    style={[
                      styles.scrollable_image_wrapper,
                      {
                        width: isPlaceImage ? 300 : 200, // IMAGE_HEIGHT_200 * imageAspectRatios[index],
                        height: IMAGE_HEIGHT_200,
                      },
                    ]}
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
                          {t(`common.${gender}_initial`)}
                        </Text>
                        {type === 'private' && <Text> {t('common.single_occupancy').toLowerCase()}</Text>}
                        {floorCode !== 'single_floor' && locationCount > 1 && (
                          <Text> ({t(`floors_abbreviation.${floorCode}`)})</Text>
                        )}
                      </View>
                    )}
                  </ImageBackground>
                </Pressable>
              );
            }}
            ItemSeparatorComponent={() => (
              <Pressable
                // onStartShouldSetResponder={() => true} // not sure if necessary anymore. Seems to work without it
                // onPress={onPress}
                onPress={() => onPress(place)}
                style={{ backgroundColor: colors.WHITE }}
              >
                <Divider isVertical thicknessLevel={'thin'} />
              </Pressable>
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontal_scrollable_images_wrapper}
          />
        )}

        <View pointerEvents={'none'} style={styles.restroom_feature_icon_list_wrapper}>
          <RestroomFeatureIconList restroomFeatures={restroomFeatures} />
        </View>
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

        <View style={styles.badges_or_icon_texts_and_distance_wrapper}>
          {isAdmin && isPendingPlace ? (
            // <>
            //   <Badge text={`${locationCount} locations`} wrapperStyle={styles.badge} />
            //   <Badge text={`${imageCount} photos`} wrapperStyle={styles.badge} />
            //   <Badge text={`${itemCount} items`} wrapperStyle={styles.badge} />
            // </>
            <View style={styles.icon_texts_wrapper}>
              <IconText
                icon={'marker'}
                text={locationCount + ' loc' + (locationCount === 1 ? '' : 's')}
                // text={locationCount.toString()}
                isVisible
                isTextOnRight
                color={colors.MEDIUM_GRAY}
              />
              <Divider isVertical thicknessLevel={'line'} style={styles.icon_text_divider} />
              <IconText
                icon={'camera'}
                text={imageCount + ' pic' + (imageCount === 1 ? '' : 's')}
                // text={imageCount.toString()}
                isVisible
                isTextOnRight
                color={colors.MEDIUM_GRAY}
              />
              {itemCount > 0 && <Divider isVertical thicknessLevel={'line'} style={styles.icon_text_divider} />}
              <IconText
                icon={'box'}
                text={itemCount + ' item' + (itemCount === 1 ? '' : 's')}
                // text={itemCount.toString()}
                isVisible={itemCount > 0}
                isTextOnRight
                color={colors.MEDIUM_GRAY}
              />
            </View>
          ) : (
            <View style={styles.badges_wrapper}>
              {openStatus !== null && (
                <Badge
                  text={t(`opening_hours.${openStatus}`)}
                  isBoldText
                  textStyle={{
                    color:
                      openStatus === 'open'
                        ? colors.GREEN
                        : openStatus === 'opens_soon' || openStatus === 'closes_soon'
                        ? colors.ORANGE
                        : colors.RED,
                  }}
                  wrapperStyle={styles.badge}
                />
              )}
              {getAvailabilityText() && <Badge text={getAvailabilityText()} isBoldText wrapperStyle={styles.badge} />}
              {cheapestItem && (
                <Badge text={getPricePoint(cheapestItem) + '~'} isBoldText wrapperStyle={styles.badge} />
              )}
              <Badge text={t(`place_specific_categories.${specificCategory}`)} wrapperStyle={styles.badge} />
              {/* {locationCount > 1 && (
                <Badge
                  text={locationCount + ' ' + t('list_card.locations')}
                  // text={`${locationCount} locations`}
                  wrapperStyle={styles.badge}
                />
              )} */}
              {paymentOption?.isCashOnly && <Badge text={t('common.cash_only')} />}
            </View>
          )}
          {distanceText !== null && (
            <Text type={'body'} style={styles.distance_text}>
              {distanceText}
            </Text>
          )}
        </View>

        {isAdmin && (
          <View style={styles.timestamps_and_place_status_wrapper}>
            <View style={styles.created_and_updated_dates_wrapper}>
              <Text style={styles.created_date_text}>{getElapsedTime(createdAt)}</Text>
              {createdAt !== updatedAt && <Text>({t('list_card.updated') + ' ' + getElapsedTime(updatedAt)})</Text>}
            </View>
            <Label
              text={
                isPendingPlace ? 'PENDING' : isApprovedPlaceWithSuggestedEdits ? 'APPROVED w/ suggestions' : 'APPROVED'
              }
              // textType={'label_small'}
              color={
                isPendingPlace
                  ? fontColors.ORANGE
                  : isApprovedPlaceWithSuggestedEdits
                  ? fontColors.PURPLE
                  : fontColors.BLUE
              }
              wrapperStyle={styles.place_status_text}
            />
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  list_card_wrapper: {
    backgroundColor: colors.WHITE,
    overflow: isIos ? 'visible' : 'hidden', // ?
  },

  // * TOP CONTENT
  full_width_image: {
    width: '100%',
    height: IMAGE_HEIGHT_200,
    // borderColor: 'red',
    // borderWidth: 10,
  },
  horizontal_scrollable_images_wrapper: {
    backgroundColor: colors.SECONDARY,
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  scrollable_image_wrapper: {
    // width: 300,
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
    alignItems: 'center',
    paddingVertical: 2,
    paddingHorizontal: 4,
    // backgroundColor: colors.WHITE,
    backgroundColor: '#ffffffd1',
    borderRadius: 5,
  },
  restroom_feature_icon_list_wrapper: {
    position: 'absolute',
    bottom: 0,
    padding: 8,
    backgroundColor: '#ffffffbd', // ! temp
    borderTopRightRadius: 20,
  },

  // * BOTTOM CONTENT
  bottom_content_wrapper: {
    paddingVertical: 12,
    // paddingHorizontal: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },

  title_and_ratings_wrapper: {
    flexDirection: 'row',
    marginHorizontal: 8,
    // borderColor: 'green',
    // borderWidth: 1,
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

  badges_or_icon_texts_and_distance_wrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    marginHorizontal: 8,
    // marginRight: 8,
    // marginBottom: 12,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  // isAdmin && isPendingPlace
  icon_texts_wrapper: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 12,
    // marginHorizontal: 8,
    marginRight: 8,
    // marginBottom: 12,
    // borderColor: 'dodgerblue',
    // borderWidth: 1,
  },
  icon_text_divider: {
    marginHorizontal: 12,
  },

  badges_wrapper: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  badge: {
    marginTop: 12,
    // marginHorizontal: 4,
    marginRight: 8,
    backgroundColor: colors.LIGHTEST_GRAY,
  },
  distance_text: {
    alignSelf: 'flex-end',
  },

  timestamps_and_place_status_wrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 12,
    marginHorizontal: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  created_and_updated_dates_wrapper: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  created_date_text: {
    marginRight: 8,
  },
  place_status_text: {
    flex: 1,
    justifyContent: 'flex-end',
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default memo(ListCard);
