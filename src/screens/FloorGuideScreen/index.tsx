import React, { useEffect, useState } from 'react';
import { ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Divider, Heading, IconButton, Text } from '@atoms';
import { LocationItem } from '@organisms';
// import RestroomLocationInfoModal from './RestroomLocationInfoModal'; // ! delete
import routes from '@routes';
import { colors, defaultStyles, fontColors } from '@constants';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';

// * FloorGuideScreen is not included in MVP -> IT IS NOW
// todo: REFACTOR
// todo: add floor maps
// todo (stretch): apply gesture handler to floor maps

const DURATION = 200;
const DELAY = 200;

interface FloorGuideScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

const FloorGuideScreen: React.FC<FloorGuideScreenProps> = ({ navigation, route }) => {
  const {
    placeId,
    initialFloorCode,
    floors,
    restroomSuggestions,
    isAdmin,
    //  basicFloors
  } = route.params;

  const { t } = useTranslation();
  const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();

  // console.log('🍔 floors:', JSON.stringify(floors, null, 2));
  const [selectedFloorCode, setSelectedFloorCode] = useState<string>(initialFloorCode);
  const [selectedLocationImageUrl, setSelectedLocationImageUrl] = useState<string | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  // const [floorMapImageDimensions, setFloorMapImageDimensions] = useState({ width: 0, height: 0 });
  // const [filters, setFilters] = useState<string[]>([]);
  // console.log('FloorGuideScreen selectedFloorCode:', selectedFloorCode);
  // console.log('FloorGuideScreen selectedLocationImageUrl:', selectedLocationImageUrl);
  // console.log('FloorGuideScreen selectedLocationId:', selectedLocationId);
  // console.log('⭐️ filters:', filters);

  // todo: make sure I actually need each variable below
  const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);
  const selectedFloor = floors[selectedFloorIndex];
  const locations = selectedFloor.locations;
  const selectedLocationIndex = locations.findIndex((location) => location._id === selectedLocationId);
  const selectedLocation = locations[selectedLocationIndex];
  const selectedFloorId = floors[selectedFloorIndex]._id;
  // console.log('selectedLocationIndex:', JSON.stringify(selectedLocationIndex, null, 2));
  // console.log('selectedLocation:', JSON.stringify(selectedLocation, null, 2));
  // const selectedLocation = locations.findIndex((location) => location.imageUrls[0] === selectedLocationImageUrl);
  // console.log('========');
  // console.log('selectedFloorIndex:', selectedFloorIndex);
  // console.log('selectedFloor:', JSON.stringify(selectedFloor, null, 2));
  // console.log('locations:', JSON.stringify(locations, null, 2));
  // console.log('selectedLocation:', JSON.stringify(selectedLocation, null, 2));

  // * Header-related useEffect
  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <Pressable onPress={onPressOutsideLocationDot} style={[styles.header_wrapper, { paddingTop: topInset }]}>
          <IconButton
            icon="chevron_left"
            theme="secondary"
            buttonType="text"
            hitSlop={{ top: 16, right: 16, bottom: 16, left: 16 }}
            onPress={navigation.goBack}
            buttonStyle={styles.back_button}
            pressableStyle={{ marginHorizontal: 8 }}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
            style={styles.horizontal_scrollable_floor_buttons_wrapper}
          >
            {floors.map((floor, index) => {
              const { floorCode, order, locations } = floor;
              const isSelectedFloor = floorCode === selectedFloorCode;
              return (
                <Button
                  key={floorCode}
                  text={t(`floors_abbreviation.${floorCode}`)}
                  theme={isSelectedFloor ? 'secondary' : 'light_yellow'}
                  hitSlop={{ top: 12, right: 8, bottom: 12, left: 8 }}
                  onPress={() => onPressFloorButton(floorCode)}
                  textStyle={{ fontWeight: 'bold' }}
                  buttonStyle={[styles.floor_button, { opacity: !isSelectedFloor && !locations.length ? 0.4 : 1 }]}
                />
              );
            })}
          </ScrollView>
        </Pressable>
      ),
    });
  }, [navigation, floors, selectedFloorCode, t, topInset]);

  // ! temp commented out
  // const firstRenderRef = useRef(true);
  // const imageScaleRef = useRef(new Animated.Value(1)).current;
  // useEffect(() => {
  //   // * return on initial render
  //   if (firstRenderRef.current) {
  //     firstRenderRef.current = false;
  //     return;
  //   }

  //   // * get dimensions of image
  //   // console.log(selectedFloorCode, 'floorMapImageUrl:', selectedFloor.floorMapImageUrl);
  //   Image.getSize(selectedFloor.floorMapImageUrl, (width, height) => {
  //     // console.log('width:', width, 'height', height);
  //     setFloorMapImageDimensions({ width, height });
  //   });

  //   imageScaleRef.setValue(1);
  // }, [selectedFloorCode]);

  const onPressFloorButton = (floorCode: string) => {
    // console.log('onPressFloorButton floorCode:', floorCode, selectedLocationId);
    if (selectedLocationId) {
      // console.log('NULLIFY SELECTED LOCATION ID', selectedLocationId);
      setSelectedLocationId(null);
    }
    // * return if already on that particular floor
    if (selectedFloorCode === floorCode) {
      // console.log('1️⃣ return if already on that particular floor');
      return;
    }
    // * if currently has a selected restroom location, deselect that location
    if (selectedLocationImageUrl) {
      // console.log('2️⃣ if currently has a selected restroom location, deselect that location');
      setSelectedLocationImageUrl(null);
    }
    setSelectedFloorCode(floorCode);
  };

  const onPressLocationImage = (locationImageUrls: string[], initialIndex: number) => {
    navigation.navigate(routes.VIEW_IMAGES, { images: locationImageUrls, initialIndex });
  };

  const onPressLocationDot = (locationId: string) => {
    setSelectedLocationId(locationId);
  };

  const onPressOutsideLocationDot = () => {
    setSelectedLocationId(null);
  };

  return (
    <View style={styles.floor_guide_screen_wrapper}>
      <Pressable
        disabled={!selectedFloor?.floorMap?.imageUrl}
        onPress={onPressOutsideLocationDot}
        style={styles.floor_guide_screen_pressable}
      >
        {/* {currentRestroomLocationId !== null && (  // ! delete
        <RestroomLocationInfoModal
          titleText={currentRestroomLocation.locationDescriptor || `near ${currentRestroomLocation.nearbyPlace}`}
          restroomLocationImageUrl={currentRestroomLocation.mainImageUrl} // ! temp value
          genders={currentRestroomLocation.genders}
          // isVisible={currentRestroomLocationId !== null}
          // onClose={() => setCurrentRestroomLocationId(null)}
        />
      )} */}
        {selectedFloor?.floorMap?.imageUrl ? (
          <>
            <Heading text={t(`floors_full_name.${selectedFloorCode}`)} style={styles.floor_map_heading} />
            <ImageBackground
              source={{ uri: selectedFloor?.floorMap?.imageUrl }}
              defaultSource={TempLoadingImage}
              resizeMode={'contain'}
              imageStyle={styles.floor_map_image}
              style={styles.floor_map_image_wrapper}
            >
              {locations.map((location, index) => {
                const { _id, floorMapCoordinates } = location;
                // todo: fix problem where the dots don't have _id when admins are in FloorGuideScreen. Most likely has to do with the fact that we don't fetch _id in getPendingPlace query 8/2/2023
                const isSelected = _id === selectedLocationId;
                // console.log('location:', JSON.stringify(location, null, 2));
                // console.log(_id, 'isSelected:', isSelected);
                return (
                  <Pressable
                    key={index}
                    onPress={() => onPressLocationDot(_id)}
                    style={[
                      styles.marker,
                      {
                        width: 24,
                        height: 24,
                        // width: isSelected ? 48 : 24,
                        // height: isSelected ? 48 : 24,
                        left: floorMapCoordinates?.x,
                        top: floorMapCoordinates?.y,
                        borderRadius: isSelected ? 24 : 12,
                        backgroundColor: isSelected ? colors.RED : colors.PRIMARY,
                        borderColor: colors.WHITE,
                        borderWidth: 1,
                        transform: [{ translateX: -13 }, { translateY: -13 }],
                        // transform: [{ translateX: isSelected ? -25 : -13 }, { translateY: isSelected ? -25 : -13 }],
                      },
                    ]}
                  />
                );
              })}
            </ImageBackground>
          </>
        ) : (
          <ScrollView
            contentContainerStyle={[
              styles.vertical_scrollable_location_items_content_wrapper,
              { paddingBottom: bottomInset + 24 },
            ]}
            // style={{ borderColor: 'green', borderWidth: 5 }}
          >
            <Heading text={t(`floors_full_name.${selectedFloorCode}`)} style={styles.no_floor_map_heading} />
            <View style={styles.location_count_wrapper}>
              <Text>
                {locations.length} {t(`floor_guide_screen.location${locations.length > 1 ? 's' : ''}`)}
              </Text>
            </View>
            {locations.map((location, index, array) => {
              const { description, imageUrls, restrooms } = location;
              const locationImageUrl = imageUrls[0];
              return (
                <View key={locationImageUrl} style={styles.no_floor_map_location_item_wrapper}>
                  <LocationItem
                    placeId={placeId} // ! temp
                    floorId={selectedFloorId}
                    location={location}
                    restroomSuggestions={restroomSuggestions}
                    isAdmin={isAdmin}
                    onPressImage={() => onPressLocationImage(imageUrls, 0)}
                  />
                  {index !== array.length - 1 && <Divider isTransparent thicknessLevel={'thick'} />}
                </View>
              );
            })}
          </ScrollView>
        )}

        {selectedFloor?.floorMap?.imageUrl && locations.length === 0 && (
          <View style={styles.location_count_wrapper}>
            <Text>
              {locations.length} {t(`floor_guide_screen.location${locations.length > 1 ? 's' : ''}`)}
            </Text>
          </View>
        )}
      </Pressable>

      {selectedFloor?.floorMap?.imageUrl && selectedLocationId && (
        <Animated.View
          entering={FadeInUp.duration(DURATION)
            .delay(DELAY)
            .withInitialValues({ transform: [{ translateY: 30 }], opacity: 0 })}
          exiting={FadeOutDown.duration(DURATION)
            .delay(DELAY)
            .withInitialValues({ transform: [{ translateY: 0 }], opacity: 1 })}
          // layout={Layout}
          style={[styles.floor_map_location_item_wrapper, { paddingBottom: bottomInset }]}
        >
          <LocationItem
            placeId={placeId} // ! temp
            floorId={selectedFloorId}
            location={selectedLocation}
            restroomSuggestions={restroomSuggestions}
            isAdmin={isAdmin}
            onPressImage={() => onPressLocationImage(selectedLocation?.imageUrls, 0)}
          />
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // * HEADER
  header_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 4,
    backgroundColor: colors.PRIMARY,
    borderColor: colors.LIGHTEST_GRAY,
    borderBottomWidth: 1,
  },
  back_button: {
    padding: 6,
    // opacity: 0.7,
  },
  // * FLOOR BUTTONS
  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 8,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    // paddingBottom: 4,
  },
  floor_button: {
    height: 48,
    width: 48,
    marginHorizontal: 8,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },

  floor_guide_screen_wrapper: {
    flex: 1,
  },
  floor_guide_screen_pressable: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },

  floor_map_heading: {
    flex: 0,
    marginVertical: 16,
    marginLeft: 16,
    color: fontColors.SECONDARY,
  },
  no_floor_map_heading: {
    marginTop: 16,
    marginLeft: 16,
    color: fontColors.SECONDARY,
  },

  // * FLOOR MAP
  floor_map_image_wrapper: {
    height: 300,
    // width: '100%',
    // marginHorizontal: 8,
    backgroundColor: colors.LIGHTEST_GRAY,
    borderColor: colors.LIGHTEST_GRAY,
    borderBottomWidth: 1,
    borderTopWidth: 1,
  },
  floor_map_image: {
    height: '100%',
  },
  marker: {
    position: 'absolute',
    // backgroundColor: colors.RED,
  },

  // * LOCATIONS
  vertical_scrollable_location_items_content_wrapper: {},
  location_count_wrapper: {
    alignItems: 'center',
    paddingVertical: 24,
  },

  no_floor_map_location_item_wrapper: {
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },
  floor_map_location_item_wrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: colors.WHITE,
    zIndex: 1,
    ...defaultStyles.shadow_dark,
    // borderTopRightRadius: 30,
    // borderTopLeftRadius: 30,
  },
});

export default FloorGuideScreen;
