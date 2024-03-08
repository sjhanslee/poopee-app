import React, { /* useEffect, useRef, */ useState } from 'react';
import {
  /* Animated, Image, ImageBackground, Pressable,*/ ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
// import { PinchGestureHandler, PanGestureHandler } from 'react-native-gesture-handler';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { Button, Divider, /* IconButton,*/ Text } from '@atoms';
import { LocItem, Screen } from '@organisms';
// import RestroomLocationInfoModal from './RestroomLocationInfoModal';
import routes from '@routes';
import { colors } from '@constants';
import { useTranslation } from '@hooks';
import TempLoadingImage from '@images/rectangle_gray.png';

// * FloorGuideScreen is not included in MVP -> IT IS NOW
// todo: REFACTOR
// todo: add floor maps
// todo (stretch): apply gesture handler to floor maps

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

  // console.log('🍔 floors:', JSON.stringify(floors, null, 2));
  const [selectedFloorCode, setSelectedFloorCode] = useState<string>(initialFloorCode);
  const [selectedLocationImageUrl, setSelectedLocationImageUrl] = useState<string | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  // console.log('selectedLocationId:', selectedLocationId);
  // const [floorMapImageDimensions, setFloorMapImageDimensions] = useState({ width: 0, height: 0 });
  // const [filters, setFilters] = useState<string[]>([]);
  // console.log('selectedFloorCode:', selectedFloorCode);
  // console.log('selectedLocationImageUrl:', selectedLocationImageUrl);
  // console.log('⭐️ filters:', filters);

  // todo: make sure I actually need each variable below
  const selectedFloorIndex = floors.findIndex((floor) => floor.floorCode === selectedFloorCode);
  const selectedFloor = floors[selectedFloorIndex];
  const locations = selectedFloor.locations;
  const selectedLocationIndex = locations.findIndex((location) => location._id === selectedLocationId);
  // console.log('selectedLocationIndex:', JSON.stringify(selectedLocationIndex, null, 2));
  const selectedLocation = locations[selectedLocationIndex];
  // console.log('selectedLocation:', JSON.stringify(selectedLocation, null, 2));
  // const selectedLocation = locations.findIndex((location) => location.imageUrls[0] === selectedLocationImageUrl);
  const selectedFloorId = floors[selectedFloorIndex]._id;
  // console.log('========');
  // console.log('selectedFloorIndex:', selectedFloorIndex);
  // console.log('selectedFloor:', JSON.stringify(selectedFloor, null, 2));
  // console.log('locations:', JSON.stringify(locations, null, 2));
  // console.log('selectedLocation:', JSON.stringify(selectedLocation, null, 2));

  // useEffect(() => {
  //   navigation?.setOptions({
  //     headerTitle: () => {
  //       const topFilters: string[] = [];
  //       basicFloors?.forEach((floor) => {
  //         const { restroomFeatures } = floor;
  //         restroomFeatures?.forEach((feature) => {
  //           const { gender, type } = feature;
  //           if (!topFilters.includes(gender)) {
  //             topFilters.push(gender);
  //           }
  //           if ((type === 'accessible' || type === 'baby_changing_station') && !topFilters.includes(type)) {
  //             topFilters.push(type);
  //           }
  //         });
  //       });
  //       console.log('topFilters:', topFilters);
  //       return (
  //         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ borderColor: 'red', borderWidth: 1 }}>
  //           {topFilters?.map((filter) => {
  //             console.log('topFilter:', filter);
  //             return (
  //               <Button
  //                 key={filter}
  //                 text={filter}
  //                 theme={filters.includes(filter) ? 'secondary' : 'white'}
  //                 isFloating
  //                 onPress={() => {
  //                   setFilters((prevFilters) => [...prevFilters, filter]);
  //                 }}
  //               />
  //             );
  //           })}
  //         </ScrollView>
  //       );
  //     },
  //   });
  // }, [filters]);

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
    // console.log('onPressFloorButton floorCode:', floorCode);
    if (selectedLocationId) {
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

  const onPressLocationItem = (locationImageUrl: string) => {
    // console.log('onPressLocationItem:', locationImageUrl);
    if (locationImageUrl !== selectedLocationImageUrl) {
      setSelectedLocationImageUrl(locationImageUrl); // * select
    } else {
      setSelectedLocationImageUrl(null); // * deselect
    }
  };

  // todo: uncomment if using code
  // const onPinchImage = Animated.event([{ nativeEvent: { scale: imageScaleRef } }], { useNativeDriver: true });

  // const imageTranslateXRef = useRef(new Animated.Value(0)).current;
  // const onPanImage = Animated.event([{ nativeEvent: { translationX: imageTranslateXRef } }], {
  //   // listener: (event) => console.log('Hello', event.nativeEvent),
  //   useNativeDriver: true,
  // });

  const onPressLocationDot = (locationId: string) => {
    setSelectedLocationId(locationId);
  };

  const onPressOutsideLocationDot = () => {
    setSelectedLocationId(null);
  };

  return (
    <Pressable
      onPress={onPressOutsideLocationDot}
      style={{
        flex: 1,
        // borderColor: 'red',
        // borderWidth: 5,
      }}
    >
      <Screen>
        {/* {currentRestroomLocationId !== null && (
        <RestroomLocationInfoModal
          titleText={currentRestroomLocation.locationDescriptor || `near ${currentRestroomLocation.nearbyPlace}`}
          restroomLocationImageUrl={currentRestroomLocation.mainImageUrl} // ! temp value
          genders={currentRestroomLocation.genders}
          // isVisible={currentRestroomLocationId !== null}
          // onClose={() => setCurrentRestroomLocationId(null)}
        />
      )} */}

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
                // text={floorCode}
                // buttonType={isSelectedFloor ? 'contained' : 'outlined'}
                onPress={() => onPressFloorButton(floorCode)}
                hitSlop={{ top: 12, right: 8, bottom: 12, left: 8 }}
                textStyle={{ fontWeight: 'bold' }}
                buttonStyle={[
                  styles.floor_button,
                  {
                    backgroundColor: isSelectedFloor ? colors.PRIMARY : colors.GRAY_LINE_1,
                    opacity: !isSelectedFloor && !locations.length ? 0.4 : 1,
                  },
                ]}
              />
            );
          })}
        </ScrollView>

        {selectedFloor?.floorMap?.imageUrl ? (
          <ImageBackground
            source={{ uri: selectedFloor?.floorMap?.imageUrl }}
            defaultSource={TempLoadingImage}
            resizeMode={'contain'}
            imageStyle={styles.floor_map_image}
            style={styles.floor_map_image_background}
          >
            {/* <View style={{ borderColor: 'red', borderWidth: 5 }}></View> */}
            {locations.map((location, index) => {
              // console.log('location:', JSON.stringify(location, null, 2));
              const { _id, floorMapCoordinates } = location;
              // todo: fix problem where the dots don't have _id when admins are in FloorGuideScreen. Most likely has to do with the fact that we don't fetch _id in getPendingPlace query 8/2/2023
              const isSelected = _id === selectedLocationId;
              // console.log(_id, 'isSelected:', isSelected);
              return (
                <Pressable
                  key={index}
                  onPress={() => onPressLocationDot(_id)}
                  style={{
                    position: 'absolute',
                    width: isSelected ? 48 : 24,
                    height: isSelected ? 48 : 24,
                    left: floorMapCoordinates?.x,
                    top: floorMapCoordinates?.y,
                    backgroundColor: colors.RED,
                    borderColor: colors.WHITE,
                    borderWidth: 1,
                    borderRadius: isSelected ? 24 : 12,
                    transform: [{ translateX: isSelected ? -25 : -13 }, { translateY: isSelected ? -25 : -13 }],
                  }}
                ></Pressable>
              );
            })}
          </ImageBackground>
        ) : (
          <ScrollView contentContainerStyle={styles.vertical_scrollable_location_items_content_wrapper}>
            <View style={styles.location_count_wrapper}>
              <Text>
                {locations.length} {t(`floor_guide_screen.location${locations.length > 1 ? 's' : ''}`)}
              </Text>
            </View>
            {locations.map((location, index, array) => {
              const { description, imageUrls, restrooms } = location;
              const locationImageUrl = imageUrls[0];
              return (
                <View key={locationImageUrl}>
                  <LocItem
                    placeId={placeId} // ! temp
                    floorId={selectedFloorId}
                    location={location}
                    restroomSuggestions={restroomSuggestions}
                    isSelected={locationImageUrl === selectedLocationImageUrl}
                    isSingleLocation={array.length === 1}
                    isAdmin={isAdmin}
                    onPress={() => onPressLocationItem(locationImageUrl)}
                    onPressImage={() => onPressLocationImage(imageUrls, 0)}
                  />
                  {index !== array.length - 1 && <Divider isTransparent thicknessLevel={'thick'} />}
                </View>
              );
            })}
          </ScrollView>
        )}

        {/* <View style={styles.floor_map_wrapper}>
              // <Pressable // ! be careful when uncommenting
                  // onPress={({ nativeEvent }) => {
                  //   const { locationX, locationY, pageX, pageY } = nativeEvent;
                  //   console.log('locationX', locationX, 'locationY', locationY, 'pageX', pageX, 'pageY', pageY);
                  // }}
                  // style={{ borderColor: 'green', borderWidth: 1 }}
               // >
        <ImageBackground
        source={{ uri: selectedFloor?.floorMapImageUrl }}
          style={{
            height: floorMapImageDimensions.height,
            width: floorMapImageDimensions.width,
            // transform: [{ scale: imageScaleRef }, { translateX: imageTranslateXRef }],
          }}
        >
          {selectedFloor?.floorMapRestroomLocations?.map((location, index) => {
            const { locationId, coordinatesInfo } = location;
            const { x, y } = coordinatesInfo;
            // console.log('coordinatesInfo:', coordinatesInfo);
            return (
              // <View
              //   key={index}
              //   style={{
              //     width: 10,
              //     height: 10,
              //     backgroundColor: 'red',
              //     transform: [{ translateX: x }, { translateY: y }],
              //   }}
              // />
              <View
                key={index}
                style={{
                  // borderColor: 'orange',
                  // borderWidth: 1,
                  alignSelf: 'flex-start',
                  transform: [{ translateX: x - 24 }, { translateY: y - 24 }],
                  // transform: [{ translateX: x }, { translateY: y }],
                }}
              >
                <IconButton
                  icon={'add'}
                  buttonType={locationImageUrl === selectedLocationImageUrl ? 'contained' : 'outlined'}
                  onPress={() => onPressLocationItem(locationImageUrl)} // todo: create locationImageUrl variable!!!
                  buttonStyle={{
                    // alignSelf: 'flex-start',
                    // transform: [{ translateX: x }, { translateY: y }],
                    // backgroundColor: 'red',
                    padding: 9,
                    borderColor: colors.RED,
                    borderWidth: 3,
                  }}
                  // pressableStyle
                />
              </View>
              // <IconButton
              //   key={index}
              //   icon={'add'}
              //   onPress={() => onPressLocationItem(locationImageUrl)} // todo: create locationImageUrl variable!!!
              //   buttonStyle={{
              //     alignSelf: 'flex-start',
              //     transform: [{ translateX: x }, { translateY: y }],
              //     backgroundColor: 'red',
              //   }}
              //   pressableStyle
              // />
            );
          })}
        </ImageBackground>
      // </Pressable> // ! be careful when uncommenting
      </View> */}

        {/* <PanGestureHandler onGestureEvent={onPanImage}>
        <Animated.View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: 'blue',
            borderWidth: 5,
          }}
        >
          <PinchGestureHandler onGestureEvent={onPinchImage}>
            <Animated.Image
              source={{ uri: selectedFloor?.floorMapImageUrl }}
              style={{
                height: floorMapImageDimensions.height,
                width: floorMapImageDimensions.width,
                transform: [{ scale: imageScaleRef }, { translateX: imageTranslateXRef }],
              }}
            />
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler> */}

        {selectedLocationId && (
          <ScrollView contentContainerStyle={styles.vertical_scrollable_location_items_content_wrapper}>
            <LocItem
              placeId={placeId} // ! temp
              floorId={selectedFloorId}
              location={selectedLocation}
              restroomSuggestions={restroomSuggestions}
              // isSelected
              isSelected={selectedLocation?.imageUrls[0] === selectedLocationImageUrl}
              isSingleLocation={locations.length === 1}
              isAdmin={isAdmin}
              onPress={() => onPressLocationItem(selectedLocation?.imageUrls[0])}
              onPressImage={() => onPressLocationImage(selectedLocation?.imageUrls, 0)}
            />
          </ScrollView>
        )}

        {locations.length === 0 && (
          <View style={styles.location_count_wrapper}>
            <Text>
              {locations.length} {t(`floor_guide_screen.location${locations.length > 1 ? 's' : ''}`)}
            </Text>
          </View>
        )}
      </Screen>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  floor_map_image_background: {
    height: 300,
    // width: '100%',
    // marginHorizontal: 8,
    borderColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  floor_map_image: {
    height: '100%',
    // borderRadius: 10,
    // borderColor: 'green',
    // borderWidth: 5,
  },

  // * FLOOR BUTTONS
  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 8,
    // paddingHorizontal: 12,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    flexGrow: 0,
    paddingVertical: 12,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  floor_button: {
    height: 48,
    width: 48,
    marginHorizontal: 8,
    // marginHorizontal: 4,
    paddingVertical: 0,
    paddingHorizontal: 0,
    // borderRadius: 24,
  },

  // * FLOOR MAP
  floor_map_wrapper: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 350,
    borderColor: 'red',
    borderWidth: 5,
  },

  // * LOCATIONS
  vertical_scrollable_location_items_content_wrapper: {
    // paddingVertical: 24,
    paddingBottom: 24,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  location_count_wrapper: {
    alignItems: 'center',
    paddingVertical: 24,
    // borderColor: 'green',
    // borderWidth: 5,
  },
});

export default FloorGuideScreen;
