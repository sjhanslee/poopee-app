import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, ImageBackground, Pressable, StyleSheet, View } from 'react-native';
import IconText from '../IconText';
import RestroomFeatureIconList from '../RestroomFeatureIconList';
import { Badge, Divider, Heading, Text } from '@atoms';
import { Coordinates } from '@types';
import { colors, defaultStyles, fontColors, isIos } from '@constants';
import { convertDistanceFormat, getDistance, getElapsedTime, getPlaceFullName, getPricePoint } from '@utils';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';
import TempNoImage from '@images/no_image.png';

// todo: apply translations to distanceText
// todo: rename component to PlaceCard
// todo (after MVP): solve aspect ratio-related issue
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

const IMAGE_WIDTH = 300;
const IMAGE_HEIGHT_200 = 200;
const IMAGE_HEIGHT_150 = 150;

interface ListCardProps {
  place: any;
  userCoordinates: Coordinates | null;
  cardType: 'search_map' | 'search_list' | 'admin_map' | 'admin_list'; // ! delete
  onPress: any;
}

const ListCard = ({ place, userCoordinates, cardType, onPress }: ListCardProps) => {
  const { t } = useTranslation();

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
    imageCount, // ! only in Admin Screen ListContent
    restroomFeatures,
    locationCount,
    itemCount, // ! only in Admin Screen ListContent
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
  // console.log(name.toUpperCase(), 'mainImageUrl:', mainImageUrl);
  // console.log('restroomImages:', JSON.stringify(restroomImages, null, 2));
  // console.log('ListCard place:', JSON.stringify(place, null, 2));
  // console.log('ListCard place.cheapestItem:', place.cheapestItem);

  const [images, setImages] = useState([]);
  // const images = useMemo(
  //   () => [{ gender: '', type: '', floorCode: '', url: mainImageUrl }, ...restroomImages],
  //   [mainImageUrl, restroomImages],
  // );
  // todo (after MVP): solve aspect ratio-related issue
  // const [imageAspectRatios, setImageAspectRatios] = useState<number[]>([]);
  // console.log('imageAspectRatios:', imageAspectRatios);
  // console.log(name, 'imageAspectRatios:', JSON.stringify(imageAspectRatios, null, 2));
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
  const isAdminScreen = cardType === 'admin_map' || cardType === 'admin_list';
  const isMapContent = cardType === 'search_map' || cardType === 'admin_map';
  const isFree = cheapestItem === undefined || cheapestItem === null || cheapestItem.price === 0;

  useEffect(() => {
    // console.log('ListCard useEffect');
    const mainImage = { gender: '', type: '', floorCode: '', url: mainImageUrl };
    const cardImages = [mainImage, ...restroomImages];
    setImages(cardImages);
  }, [mainImageUrl, restroomImages]);

  // todo (after MVP): solve aspect ratio-related issue
  // * get dimensions of images on mount
  // useEffect(() => {
  //   getImageAspectRatios();
  // }, []);

  // const getImageAspectRatios = async () => {
  //   const aspectRatios = await Promise.all(
  //     [{ gender: '', type: '', floorCode: '', url: mainImageUrl || '' }, ...restroomImages].map((image) => {
  //       return new Promise((resolve, reject) => {
  //         Image.getSize(
  //           image.url,
  //           (width, height) => {
  //             try {
  //               const aspectRatio = parseFloat((width / height).toFixed(2)); // * rounded to 2 decimal places
  //               resolve(aspectRatio);
  //             } catch (error) {
  //               console.log('1️⃣ ❌❌❌ error:', JSON.stringify(error, null, 2));
  //               reject(error);
  //             }
  //           },
  //           (error) => {
  //             console.log('2️⃣ ❌❌❌ error:', error.message);
  //             reject(error);
  //           },
  //         );
  //       });
  //     }),
  //   ).catch((error) => {
  //     console.log('3️⃣ ❌❌❌ error:', error.message);
  //     // Alert.alert(`ListCard error: ${error.message}`);
  //   });

  //   console.log(name, 'aspectRatios:', JSON.stringify(aspectRatios, null, 2));
  //   setImageAspectRatios(aspectRatios as number[]);
  // };

  return (
    <Pressable onPress={onPress} style={[isMapContent ? styles.map_card_wrapper : styles.list_card_wrapper]}>
      <View style={styles.top_content_wrapper}>
        {/* <Image
            source={mainImageUrl ? { uri: mainImageUrl } : TempNoImage}
            // source={{ uri: mainImageUrl }}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            style={[styles.full_width_image, { height: isSearchScreenListContent ? 200 : 150 }]}
            // style={styles.full_width_image}
          /> */}
        {/* {images.length > 1 && images.length === imageAspectRatios.length && (
          <FlatList
            // todo: create molecule component
            data={images}
            renderItem={({ item, index }) => {
              const { gender, type, floorCode, url } = item;
              return (
                <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                  <ImageBackground
                    source={url ? { uri: url } : TempNoImage}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    imageStyle={styles.scrollable_image}
                    style={[
                      styles.scrollable_image_wrapper,
                      {
                        width: IMAGE_HEIGHT_200 * imageAspectRatios[index],
                        // width: isSearchScreenListContent
                        //   ? IMAGE_HEIGHT_200 * imageAspectRatios[index]
                        //   : IMAGE_HEIGHT_150 * imageAspectRatios[index],
                        height: IMAGE_HEIGHT_200,
                        // height: isSearchScreenListContent ? IMAGE_HEIGHT_200 : IMAGE_HEIGHT_150,
                      },
                    ]}
                    // style={[styles.scrollable_image_wrapper, { height: isSearchScreenListContent ? 200 : 150 }]}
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
        )} */}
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
            renderItem={({ item, index }) => {
              const { gender, type, floorCode, url } = item;
              // todo: refactor
              const isMainImage: boolean = !gender;
              return (
                <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                  <ImageBackground
                    source={url ? { uri: url } : TempNoImage}
                    defaultSource={TempLoadingImage}
                    resizeMode={'cover'}
                    imageStyle={styles.scrollable_image}
                    style={[
                      styles.scrollable_image_wrapper,
                      {
                        width: isMainImage ? 300 : isSearchScreenListContent ? 200 : 150, // isMainImage ? 300 : 200
                        // width: IMAGE_HEIGHT_200 * imageAspectRatios[index],
                        // width: isSearchScreenListContent
                        //   ? IMAGE_HEIGHT_200 * imageAspectRatios[index]
                        //   : IMAGE_HEIGHT_150 * imageAspectRatios[index],
                        // height: IMAGE_HEIGHT_200,
                        height: isSearchScreenListContent ? IMAGE_HEIGHT_200 : IMAGE_HEIGHT_150,
                      },
                    ]}
                    // style={[styles.scrollable_image_wrapper, { height: isSearchScreenListContent ? 200 : 150 }]}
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
                        {type === 'private' && <Text> {t('common.private').toLowerCase()}</Text>}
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
              <Pressable onStartShouldSetResponder={() => true} onPress={onPress}>
                <Divider isTransparent isVertical thicknessLevel={'thin'} />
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
        <View style={styles.badges_or_icon_texts_and_distance_wrapper}>
          {isAdminScreen ? (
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
                isSmallIcon
                isTextOnRight
                color={colors.MEDIUM_GRAY}
              />
              <Divider isVertical thicknessLevel={'line'} style={styles.icon_text_divider} />
              <IconText
                icon={'camera'}
                text={imageCount + ' pic' + (imageCount === 1 ? '' : 's')}
                // text={imageCount.toString()}
                isVisible
                isSmallIcon
                isTextOnRight
                color={colors.MEDIUM_GRAY}
              />
              {itemCount > 0 && <Divider isVertical thicknessLevel={'line'} style={styles.icon_text_divider} />}
              <IconText
                icon={'box'}
                text={itemCount + ' item' + (itemCount === 1 ? '' : 's')}
                // text={itemCount.toString()}
                isVisible={itemCount > 0}
                isSmallIcon
                isTextOnRight
                color={colors.MEDIUM_GRAY}
              />
            </View>
          ) : (
            <View pointerEvents={'none'} style={styles.badges_wrapper}>
              <Badge
                text={isFree ? t('common.free') : getPricePoint(cheapestItem) + '~'}
                // text={getPricePoint(cheapestItem)}
                isBoldText
                wrapperStyle={styles.badge}
              />
              <Badge text={t(`place_specific_categories.${specificCategory}`)} wrapperStyle={styles.badge} />
              {locationCount > 1 && (
                <Badge
                  text={locationCount + ' ' + t('list_card.locations')}
                  // text={`${locationCount} locations`}
                  wrapperStyle={styles.badge}
                />
              )}
              {/* {locationCount > 1 && (
                <IconText
                  icon={'marker'}
                  text={locationCount.toString()}
                  isVisible
                  isSmallIcon
                  isTextOnRight
                  color={colors.MEDIUM_GRAY}
                />
              )} */}
            </View>
          )}
          {distanceText !== null && (
            <Text
              type={'body'}
              // style={{ borderColor: 'green', borderWidth: 1 }}
            >
              {distanceText}
            </Text>
          )}
        </View>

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

        {isAdminScreen && (
          <View style={styles.created_and_updated_dates_wrapper}>
            <Text>{getElapsedTime(createdAt)}</Text>
            {createdAt !== updatedAt && (
              <Text style={styles.updated_date_text}>({t('list_card.updated') + ' ' + getElapsedTime(updatedAt)})</Text>
            )}
          </View>
        )}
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
    ...defaultStyles.shadow_dark, // ! used to not work because of overflow: 'hidden'
    // overflow: 'hidden', // ! previously added this to prevent the corners of images from sticking out of the card without giving borderTopLeftRadius/borderTopRightRadius in top_content_wrapper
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
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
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
    paddingHorizontal: 8,
  },

  badges_or_icon_texts_and_distance_wrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    // marginBottom: 12,
  },
  icon_texts_wrapper: {
    flex: 1,
    flexDirection: 'row',
    marginRight: 8,
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  icon_text_divider: {
    marginHorizontal: 12,
  },
  badges_wrapper: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginRight: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  badge: {
    marginRight: 10,
    marginBottom: 12,
    backgroundColor: colors.GRAY_LINE_1,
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

  created_and_updated_dates_wrapper: {
    flexDirection: 'row',
    marginTop: 12,
  },
  updated_date_text: {
    marginLeft: 8,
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
