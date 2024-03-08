import React, { useEffect, useState } from 'react';
import { ActionSheetIOS, Alert, Image, Linking, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from 'react-native-reanimated';
import { Badge, Divider, Heading, IconButton, Label, Text } from '@atoms';
import { ItemInput } from '@molecules';
import { FloorItemList, LocItem, RestItem } from '@organisms';
import OpeningHours from './OpeningHours';
import routes from '@routes';
import { Gender, RestroomSuggestion, RestroomType } from '@types';
import { colors, fontColors, isIos } from '@constants';
import { allFemaleRestroomsHaveNoFixturesInfo, getPlaceFullName, getPricePoint } from '@utils';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';
import TempNoImage from '@images/poopee_logo.png';
// import TempNoImage from '@images/no_image.png';
// import MarkerImage from '@images/map_marker_blue.png';

// TODO: work on component
// todo: create RestItemList component and move selectedRestroom state, onPressRestroom function there (same for same logic in LocItem)

const IMAGE_HEIGHT: number = 250;

interface PlaceDetailsContentProps {
  // route: any;
  place: any;
  restroomSuggestions?: RestroomSuggestion[];
  isAdmin?: boolean;
  children?: JSX.Element | JSX.Element[];
}

const PlaceDetailsContent = ({ place, restroomSuggestions, isAdmin = false, children }: PlaceDetailsContentProps) => {
  const navigation = useNavigation();
  const { top: topInset } = useSafeAreaInsets();
  const { t } = useTranslation();
  // console.log('🅰️ 🅰️ 🅰️ PlaceDetailsContent:', JSON.stringify(getCleansedObject(place), null, 2));
  // console.log('🅰️ PlaceDetailsContent restroomSuggestions:', JSON.stringify(restroomSuggestions, null, 2));

  const [imageAspectRatios, setImageAspectRatios] = useState<number[]>([]); // * width/height ratio (ex. width: 1600, height: 900 -> 16/9)

  const [selectedRestroom, setSelectedRestroom] = useState<string | null>(null); // * ONLY FOR PLACE = RESTROOM
  const [selectedLocationImageUrl, setSelectedLocationImageUrl] = useState<string | null>(
    null,
    // 'https://poopee-image-bucket.s3.us-west-1.amazonaws.com/02%3A46%3A06.063Z-244839064.jpeg',
  ); // * ONLY FOR SINGLE FLOOR PLACES WITH MULTIPLE LOCATIONS

  const restroomImageUrls: string[] = place.restroomImages.map((image) => image.url);
  const allPlaceImageUrls: string[] = place.imageUrls; // todo: rename variable since it won't be all the images (in the future, at least)
  // const allPlaceImageUrls: string[] = [...place.imageUrls, ...restroomImageUrls]; // todo: rename variable since it won't be all the images (in the future, at least)
  // const allPlaceImageUrls: string[] = place.imageUrls;
  // console.log('🍔🍔🍔 🍔🍔🍔 🍔🍔🍔 allPlaceImageUrls:', JSON.stringify(allPlaceImageUrls, null, 2));
  const hasAspectRatios: boolean = allPlaceImageUrls.length === imageAspectRatios.length;
  const isMultiFloor: boolean = place.floors.length > 1;
  // const isSingleFloor = place.floors.length === 1 && place.floors[0].floorCode === 'single_floor';
  const isSingleFloor: boolean = place.floors.length === 1;
  const placeIsRestroom: boolean =
    place.specificCategory === 'public_restroom' &&
    place.floors[0].floorCode === 'single_floor' &&
    place.floors[0].locations[0].description === 'single_location';

  // https://www.youtube.com/watch?v=czP_egcFM9k
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollViewOffset(scrollRef);

  const imageYAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-IMAGE_HEIGHT, 0, IMAGE_HEIGHT],
            [-IMAGE_HEIGHT / 2, 0, IMAGE_HEIGHT * 0.75],
          ),
        },
        {
          scale: interpolate(scrollOffset.value, [-IMAGE_HEIGHT, 0, IMAGE_HEIGHT], [2, 1, 1]),
        },
      ],
    };
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollOffset.value, [IMAGE_HEIGHT / 1.66, IMAGE_HEIGHT / 1.25], [0, 1]),
    };
  });

  const headerLeftAnimatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        scrollOffset.value,
        [IMAGE_HEIGHT / 1.66, IMAGE_HEIGHT / 1.25],
        [colors.LIGHT_GRAY, colors.PRIMARY],
      ),
      opacity: interpolate(scrollOffset.value, [0, IMAGE_HEIGHT / 1.25], [0.7, 1]),
    };
  });

  const headerLeftIconAnimatedStyle = useAnimatedStyle(() => {
    return {
      tintColor: interpolateColor(
        scrollOffset.value,
        [0, IMAGE_HEIGHT / 1.5], // Input range
        [colors.DARK_GRAY, colors.SECONDARY],
      ),
    };
  });

  // const placeFullName = useMemo(() => getPlaceFullName(place.name, place.areaName), [place.name, place.areaName]); // todo: find out why it's still rendering twice

  // ! removed cheapestItem from getPendingPlaces (it's in getPendingPlace though)
  // const pricePointText = !place.cheapestItem ? t('common.free') : getPricePoint(place.cheapestItem) + '~';

  const placeName = getPlaceFullName(place.name, place.areaName);

  // * Header-related useEffect
  useEffect(() => {
    navigation.setOptions({
      // headerTransparent: true,
      headerBackground: () => <Animated.View style={[styles.header, { height: topInset + 48 }, headerAnimatedStyle]} />,
      headerLeft: () => (
        <IconButton
          icon="chevron_left"
          theme="light_gray"
          hitSlop={{ top: 16, right: 16, bottom: 16, left: 16 }}
          onPress={navigation.goBack}
          buttonStyle={[{ padding: 6, opacity: 0.7 }]}
          pressableStyle={{ marginLeft: 8 }}
          iconAnimatedStyle={headerLeftIconAnimatedStyle}
          buttonAnimatedStyle={headerLeftAnimatedStyle}
        />
      ),
      headerTitle: () => (
        <Animated.Text
          numberOfLines={2}
          style={[
            { color: fontColors.SECONDARY, fontSize: 17, fontWeight: 600, textAlign: 'center' },
            headerAnimatedStyle,
          ]}
        >
          {placeName}
        </Animated.Text>
      ),
      // headerRight: isAdmin
      //   ? () => (
      //       <IconButton
      //         icon={'more_vertical'}
      //         buttonType={'text'}
      //         theme={'secondary'}
      //         onPress={onPressMoreOptionsButton}
      //         // buttonStyle={{ marginRight: 4, marginBottom: 8 }}
      //       />
      //     )
      //   : null,
    });
  }, [navigation]);

  // * get dimensions of images on mount
  useEffect(() => {
    getImageAspectRatios();
  }, []);

  const getAvailabilityText = () => {
    if (place.isFree) {
      return t('common.free');
    }
    switch (place.specificCategory) {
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
        return "this text shouldn't show";
    }
  };

  const getImageAspectRatios = async () => {
    const aspectRatios = await Promise.all(
      allPlaceImageUrls.map((imageUrl, index) => {
        return new Promise((resolve, reject) => {
          Image.getSize(
            imageUrl,
            (width, height) => {
              try {
                const aspectRatio = parseFloat((width / height).toFixed(2)); // * rounded to 2 decimal places
                // console.log(index, 'aspectRatio:', aspectRatio);
                resolve(aspectRatio);
              } catch (error) {
                // console.log('1️⃣ ❌❌❌ error:', JSON.stringify(error, null, 2));
                reject(error);
              }
            },
            (error) => {
              // console.log('2️⃣ ❌❌❌ error:', error.message);
              reject(error);
            },
          );
        });
      }),
    ).catch((error) => {
      // console.log('3️⃣ ❌❌❌ error:', error.message);
      // Alert.alert(`ListCard error: ${error.message}`);
    });
    // console.log('aspectRatios:', JSON.stringify(aspectRatios, null, 2));
    setImageAspectRatios(aspectRatios as number[]);
  };

  const onPressImage = (images: string[], initialIndex: number) => {
    if (!images.length) {
      return Alert.alert('No images');
    }
    navigation.navigate(routes.VIEW_IMAGES, { images, initialIndex });
  };

  // * ONLY FOR PLACE = RESTROOM
  // * when pressing restroom item ('male_shared', 'male_private', 'female_shared', 'female_private', 'unisex_shared', OR 'unisex_private')
  const onPressRestroom = (restroom: `${Gender}_${RestroomType}`) => {
    if (restroom !== selectedRestroom) {
      setSelectedRestroom(restroom); // * select
    } else {
      setSelectedRestroom(null); // * deselect
    }
  };

  const onPressLocationItem = (locationImageUrl: string) => {
    // console.log('onPressLocationItem:', locationImageUrl);
    if (locationImageUrl !== selectedLocationImageUrl) {
      setSelectedLocationImageUrl(locationImageUrl); // * select
    } else {
      setSelectedLocationImageUrl(null); // * deselect
    }
  };

  // // * ASYNC AWAIT W/ CHATGPT
  // const onPressMap = () => {
  //   const options = ['Cancel', 'Google Maps'];
  //   if (isIos) {
  //     options.push('Apple Maps');
  //   }

  //   ActionSheetIOS.showActionSheetWithOptions(
  //     {
  //       options,
  //       cancelButtonIndex: 0,
  //       userInterfaceStyle: 'light',
  //     },
  //     async (buttonIndex) => {
  //       try {
  //         const scheme = Platform.select({ ios: 'maps://', android: 'geo:0,0' });
  //         const latLng = `${place.coordinates.latitude},${place.coordinates.longitude}`;
  //         const label = getPlaceFullName(place.name, place.areaName);
  //         const url = Platform.select({
  //           ios: `${scheme}?q=${label}&ll=${latLng}`,
  //           // ios: `http://maps.apple.com/?daddr=${latLng}`,
  //           // ios: `https://www.google.com/maps/search/?api=1&query=${label}&center=${latLng}`,
  //           android: `${scheme}?q=${latLng}(${label})`,
  //         });
  //         console.log('url:', url);
  //         switch (buttonIndex) {
  //           // cancel action
  //           case 0:
  //             break;
  //           case 1:
  //             // * Open Google Maps on iOS
  //             if (isIos) {
  //               const isGoogleMapsSupported = await Linking.canOpenURL('comgooglemaps://');
  //               console.log('Google Maps isSupported:', isGoogleMapsSupported);
  //               if (isGoogleMapsSupported) {
  //                 Linking.openURL('comgooglemaps://?q=' + label);
  //               } else {
  //                 Alert.alert("Can't open Google Maps");
  //               }
  //             } else {
  //               // * Open Google Maps on Android
  //               Linking.openURL(url as string);
  //             }
  //             break;
  //           case 2:
  //             // * Open Apple Maps on iOS
  //             if (isIos) {
  //               const isAppleMapsSupported = await Linking.canOpenURL('maps://');
  //               console.log('Apple Maps isSupported:', isAppleMapsSupported);
  //               if (isAppleMapsSupported) {
  //                 Linking.openURL(url as string);
  //               } else {
  //                 Alert.alert("Can't open Apple Maps");
  //               }
  //             }
  //             break;
  //           default:
  //             break;
  //         }
  //       } catch (error) {
  //         Alert.alert(`onPressMap ERROR: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`);
  //       }
  //     },
  //   );
  // };

  // * ASYNC AWAIT
  const onPressMap = () => {
    ActionSheetIOS.showActionSheetWithOptions(
      {
        // options: ['Cancel', 'Google Maps', 'Apple Maps'],
        options: ['Cancel', isIos ? 'Apple Maps' : 'Google Maps'],
        // destructiveButtonIndex: 2,
        cancelButtonIndex: 0,
        userInterfaceStyle: 'light',
      },
      async (buttonIndex) => {
        const scheme = Platform.select({ ios: 'maps://0,0?q=', android: 'geo:0,0?q=' });
        const latLng = `${place.coordinates.latitude},${place.coordinates.longitude}`;
        const label = getPlaceFullName(place.name, place.areaName);
        const url = Platform.select({
          ios: `${scheme}${label}@${latLng}`,
          // ios: `http://maps.apple.com/?daddr=${latLng}`,
          android: `${scheme}${latLng}(${label})`,
        });
        switch (buttonIndex) {
          // * cancel action
          case 0:
            break;
          case 1:
            // * Check if Apple Maps (iOS) or Google Maps (Android) is available
            const isSupported = await Linking.canOpenURL(url as string);
            if (isSupported) {
              // * Open Apple Maps for iOS / Google Maps for Android
              Linking.openURL(url as string);
              // Linking.openURL('comgooglemaps://?q=Your%20Location');
            } else {
              // * Maps app is not available
              Alert.alert("Can't open Maps");
            }
            break;
          default:
            break;
        }
      },
    );
  };

  return (
    <>
      <Animated.ScrollView
        ref={scrollRef}
        // onScroll={(event) => {
        //   const scrolling = event.nativeEvent.contentOffset.y;
        //   console.log('onScroll scrolling:', scrolling);
        // }}
        scrollEventThrottle={16}
        scrollIndicatorInsets={{ right: 1 }}
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        {allPlaceImageUrls.length >= 2 && hasAspectRatios ? (
          <Animated.FlatList
            data={allPlaceImageUrls} // imageCategory: 'exterior'
            // data={[{ gender: '', type: '', floorCode: '', url: place.mainImageUrl }, ...place.restroomImages]} // imageCategory: 'exterior' // ! delete
            renderItem={({ item, index }) => (
              <Pressable onPress={() => onPressImage(allPlaceImageUrls, index)} style={{ flexDirection: 'row' }}>
                <Image
                  source={item ? { uri: item } : TempNoImage}
                  defaultSource={TempLoadingImage}
                  resizeMode={'cover'}
                  style={[styles.top_image, { width: IMAGE_HEIGHT * imageAspectRatios[index] }]}
                />
                {index !== allPlaceImageUrls.length - 1 && (
                  <Divider isVertical thicknessLevel="thin" style={{ backgroundColor: colors.WHITE }} />
                )}
              </Pressable>
            )}
            // TODO: ItemSeparatorComponent not working as expected in Animated.FlatList -> update react-native-reanimated? 3/7/2024
            // ItemSeparatorComponent={() => (
            //   <Divider
            //     //  isTransparent
            //     isVertical
            //     thicknessLevel={'thick'}
            //     // thicknessLevel={'thin'}
            //     style={{
            //       backgroundColor: colors.RED,
            //       height: IMAGE_HEIGHT,
            //     }}
            //   />
            // )}
            horizontal
            showsHorizontalScrollIndicator={false}
            // bounces={false}
            // style={[styles.horizontal_scrollable_top_images_wrapper]}
            style={[styles.horizontal_scrollable_top_images_wrapper, imageYAnimatedStyle]}
          />
        ) : allPlaceImageUrls.length === 1 && hasAspectRatios ? (
          <Pressable disabled={!place.mainImageUrl} onPress={() => onPressImage([place.mainImageUrl], 0)}>
            <Animated.Image
              source={place.mainImageUrl ? { uri: place.mainImageUrl } : TempNoImage}
              defaultSource={TempLoadingImage}
              resizeMode={'cover'}
              // style={[styles.full_width_image]}
              style={[styles.full_width_image, imageYAnimatedStyle]}
            />
          </Pressable>
        ) : allPlaceImageUrls.length === 0 ? (
          <Animated.Image
            source={TempNoImage}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            // style={[styles.full_width_image]}
            style={[styles.full_width_image, imageYAnimatedStyle]}
          />
        ) : (
          <Animated.Image
            source={TempLoadingImage}
            defaultSource={TempLoadingImage}
            resizeMode={'cover'}
            // style={[styles.full_width_image]}
            style={[styles.full_width_image, imageYAnimatedStyle]}
          />
        )}

        <View style={styles.white_background}>
          <View style={styles.place_name_and_badges_wrapper}>
            <Heading
              text={getPlaceFullName(place.name, place.areaName)}
              numberOfLines={3}
              style={styles.place_name_text}
            />
            {/* <Heading // todo: find out why it's still rendering twice
            text={placeFullName}
            numberOfLines={3}
            style={styles.place_name_text}
          /> */}
            <View style={styles.badges_wrapper}>
              {getAvailabilityText() && (
                <Badge
                  text={getAvailabilityText()}
                  isBoldText
                  wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
                />
              )}
              {/* {pricePointText != null && (
              <Badge text={pricePointText} wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]} />
            )} */}
              {place.cheapestItem && (
                <Badge
                  text={getPricePoint(place.cheapestItem) + '~'}
                  isBoldText
                  wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
                />
              )}
              <Badge
                text={
                  place.specificCategory
                    ? t(`place_specific_categories.${place.specificCategory}`)
                    : `${t(`place_general_categories.${place.generalCategory}`)} (${t(
                        'place_details_content.specific_category_missing',
                      )})`
                }
                // textStyle={!place.specificCategory && { color: 'red' }}
                wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
              />
              {/* <Badge
              text={place.specificCategory || `${place.generalCategory} (specific category missing)`}
              wrapperStyle={styles.gray_badge}
            /> */}
              {place.paymentOption.isCashOnly && (
                <Badge
                  text={t('common.cash_only')}
                  wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
                />
              )}
              {place.accessMethods.map((accessMethod) => {
                return (
                  <Badge
                    key={accessMethod}
                    text={t(`place_details_content.${accessMethod}`)}
                    wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
                  />
                );
              })}
              {isAdmin && allFemaleRestroomsHaveNoFixturesInfo(place.floors, place.restroomFeatures) && (
                <Badge
                  text={t('place_details_content.female_fixture_info_missing')}
                  textStyle={{ color: fontColors.RED }}
                  // wrapperStyle={styles.badge_with_margin_right}
                  // wrapperStyle={styles.gray_badge}
                  wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
                />
              )}
              {isAdmin && restroomSuggestions !== undefined && restroomSuggestions.length > 0 && (
                <Badge
                  text={restroomSuggestions.length + ' ' + t('place_details_content.suggestions')}
                  isBoldText
                  textStyle={{ color: fontColors.PURPLE }}
                  wrapperStyle={[styles.badge_with_margin_right, styles.gray_badge]}
                  // wrapperStyle={styles.badge_with_margin_right}
                />
              )}
            </View>

            <OpeningHours openingHours={place.openingHours} />
          </View>

          <Divider
          // style={styles.line_divider} // ! delete
          />

          {isMultiFloor ? (
            <FloorItemList
              placeId={place._id}
              floors={place.floors}
              restroomSuggestions={restroomSuggestions}
              isAdmin={isAdmin}
            />
          ) : isSingleFloor ? (
            placeIsRestroom ? (
              <View style={styles.section_wrapper}>
                <Label text={t('place_details_content.restroom_info')} wrapperStyle={styles.section_label} />
                {place.floors[0].locations[0].restrooms.map((restroom, index, array) => {
                  const { _id, gender, type, imageUrls, roomCount, toilet, urinal } = restroom; // todo: delete _id here, a pending place doesn't have _id yet (TypeError: property is not configurable)
                  const genderAndRestroomType = `${gender}_${type}`;
                  const suggestedEdits = restroomSuggestions?.filter((suggestion) => {
                    return suggestion.restroom.gender === gender && suggestion.restroom.type === type;
                  });
                  // console.log(gender, type, 'suggestedEdits:', JSON.stringify(suggestedEdits, null, 2));
                  return (
                    <RestItem
                      key={genderAndRestroomType}
                      placeId={place._id}
                      floorId={place.floors[0]._id}
                      locationId={place.floors[0].locations[0]._id}
                      restroom={restroom}
                      suggestedEdits={suggestedEdits}
                      isSelected={genderAndRestroomType === selectedRestroom}
                      isOnlyRestroom={array.length === 1}
                      isAdmin={isAdmin}
                      onPress={() => onPressRestroom(genderAndRestroomType)} // todo: make sure red underline is gone by the time React Navigation-related typescript is applied
                    />
                  );
                })}
              </View>
            ) : (
              <View style={styles.section_wrapper}>
                <Label
                  text={
                    place.floors[0].locations.length > 1
                      ? `${place.floors[0].locations.length} ${t('place_details_content.restroom_locations')}`
                      : t('place_details_content.restroom_location')
                  }
                  wrapperStyle={styles.section_label}
                />
                {place.floors[0].locations.map((location, index, array) => {
                  // console.log('😎 location:', JSON.stringify(location, null, 2));
                  const locationImageUrl = location.imageUrls[0];
                  // console.log('isSelected', locationImageUrl === selectedLocationImageUrl);
                  // const suggestedEdits = restroomSuggestions?.filter((suggestion) => {
                  //   return suggestion.restroom.gender === gender && suggestion.restroom.type === type;
                  // });
                  return (
                    <View key={locationImageUrl}>
                      <LocItem
                        placeId={place._id}
                        floorId={place.floors[0]._id}
                        location={location}
                        restroomSuggestions={restroomSuggestions}
                        // isSelected={array.length === 1 || locationImageUrl === selectedLocationImageUrl}
                        isSelected={locationImageUrl === selectedLocationImageUrl}
                        isSingleLocation={array.length === 1}
                        isAdmin={isAdmin}
                        onPress={() => onPressLocationItem(locationImageUrl)}
                        onPressImage={() => onPressImage(location.imageUrls, 0)}
                      />
                      {index !== array.length - 1 && <Divider isTransparent thicknessLevel={'thick'} />}
                    </View>
                  );
                })}
              </View>
            )
          ) : (
            <View>
              <Text>THERE ARE NO FLOORS (THIS SHOULDN'T SHOW)</Text>
            </View>
          )}

          {place.menu.imageUrls.length > 0 && (
            <>
              <Divider
              // style={styles.line_divider} // ! delete
              />
              <View style={styles.section_wrapper}>
                <Label
                  text={t('place_details_content.menu')}
                  // text={t('place_details_content.menu')}
                  wrapperStyle={styles.section_label}
                />
                <ScrollView
                  // todo: create ItemInputList organism
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
                  style={styles.horizontal_scrollable_items_wrapper}
                >
                  {place.menu.imageUrls.map((imageUrl, index, array) => {
                    return (
                      <Pressable
                        key={imageUrl}
                        onPress={() => onPressImage(array, index)}
                        style={({ pressed }) => {
                          return [styles.pressable_image_text_content, pressed && styles.image_pressed];
                        }}
                      >
                        <Image
                          source={{ uri: imageUrl }}
                          defaultSource={TempLoadingImage}
                          resizeMode={'cover'}
                          style={[styles.image]}
                          // style={[styles.image, { width: imageWidths[index] }]}
                        />
                        {/* <Text numberOfLines={3} style={{ width: 100, marginTop: 12, textAlign: 'center' }}>
                    temp temp temp temp temp
                  </Text> */}
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>
            </>
          )}

          {place.items.length > 0 && (
            <>
              <Divider
              // style={styles.line_divider} // ! delete
              />
              <View style={styles.section_wrapper}>
                <Label
                  // text={
                  //   place.generalCategory === 'food_and_drink'
                  //     ? t('place_details_content.menu')
                  //     : t('place_details_content.things_to_buy')
                  // }
                  text={t('place_details_content.items')}
                  wrapperStyle={styles.section_label}
                />
                <ScrollView
                  // todo: create ItemInputList organism
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontal_scrollable_items_content_wrapper}
                  style={styles.horizontal_scrollable_items_wrapper}
                >
                  {place.items?.map((item, index) => {
                    const { name, price, currencyCode, imageUrls } = item;
                    const imageUrl = imageUrls[0];
                    return (
                      <View key={index} style={styles.item_wrapper}>
                        <ItemInput
                          name={name}
                          price={price}
                          currencyCode={currencyCode}
                          requiresTax={place.paymentOption.requiresTax}
                          imageUrl={imageUrl}
                          isViewOnly
                        />
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
            </>
          )}

          <Divider
          // style={styles.line_divider} // ! delete
          />

          <View style={styles.section_wrapper}>
            <Label text={t('place_details_content.map')} wrapperStyle={styles.section_label} />
            <MapView
              region={{
                latitude: place.coordinates.latitude,
                longitude: place.coordinates.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
              loadingEnabled
              showsUserLocation
              showsMyLocationButton={false}
              showsCompass={false}
              // * for disabling user interaction
              zoomEnabled={false}
              rotateEnabled={false}
              scrollEnabled={false}
              // showsPointsOfInterest={false}
              onPress={onPressMap}
              loadingIndicatorColor={colors.SECONDARY}
              loadingBackgroundColor={colors.PRIMARY}
              style={styles.map}
              // customMapStyle={mapStyles2}
            >
              <Marker coordinate={place.coordinates}>
                {/* <Image source={MarkerImage} style={styles.map_marker_image} /> */}
                <View
                  style={[styles.circular_marker, { backgroundColor: colors.PRIMARY, borderColor: colors.SECONDARY }]}
                />
              </Marker>
            </MapView>
          </View>
        </View>
      </Animated.ScrollView>

      {children}
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.PRIMARY,
    // height: 108, // 100, 103?
    // height: 120,
  },

  vertical_scrollable_wrapper: {
    backgroundColor: colors.BACKGROUND,
  },
  vertical_scrollable_content_wrapper: {
    paddingBottom: 100, // ! don't remember why I added this
  },

  // * TOP IMAGE(S)
  horizontal_scrollable_top_images_wrapper: {
    backgroundColor: colors.SECONDARY,
  },
  top_image: {
    height: IMAGE_HEIGHT,
  },
  full_width_image: {
    width: '100%',
    height: IMAGE_HEIGHT,
  },

  white_background: {
    backgroundColor: colors.WHITE,
  },

  // * PLACE NAME and BADGES
  place_name_and_badges_wrapper: {
    paddingTop: 24,
    paddingBottom: 12,
    // paddingVertical: 24,
    paddingHorizontal: 16,
  },
  place_name_text: {
    marginBottom: 16,
    color: fontColors.DARK_GRAY,
  },
  badges_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badge_with_margin_right: {
    marginRight: 8,
  },
  gray_badge: {
    marginBottom: 12,
    backgroundColor: colors.LIGHTEST_GRAY,
  },

  // * GENERAL SECTION WRAPPER
  section_wrapper: {
    marginVertical: 24,
  },
  section_label: {
    marginHorizontal: 16,
    marginBottom: 16,
  },

  // * MENU
  pressable_image_text_content: {
    marginHorizontal: 8,
  },
  image_pressed: {
    opacity: 0.7,
  },
  image: {
    height: 100,
    width: 100,
    borderRadius: 15,
  },

  // * PRICE LIST
  horizontal_scrollable_items_content_wrapper: {
    paddingHorizontal: 8,
    // borderColor: 'yellow',
    // borderWidth: 5,
  },
  horizontal_scrollable_items_wrapper: {
    // paddingTop: 12,  // ! delete
    // borderColor: 'green',
    // borderWidth: 5,
  },
  item_wrapper: {
    marginHorizontal: 8,
    // borderColor: 'blue',
    // borderWidth: 1,
  },

  map: {
    height: 200,
    width: '100%',
  },
  map_marker_image: {
    width: 25,
    height: 33,
    bottom: 16.5, // * half of height
  },
  circular_marker: {
    width: 16,
    height: 16,
    // borderColor: colors.SECONDARY,
    borderWidth: 1,
    borderRadius: 12,
  },

  // ! delete
  // line_divider: {
  //   height: 1,
  //   marginHorizontal: 16,
  //   marginVertical: 24,
  // },
});

export default PlaceDetailsContent;
