import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, ImageBackground, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { PinchGestureHandler, PanGestureHandler } from 'react-native-gesture-handler';
import { Button, Divider, Icon, IconButton, Label, Text } from '@atoms';
import { Screen } from '@organisms';
import RestroomLocationInfoModal from './RestroomLocationInfoModal';
// import TEMP_FLOOR_MAPS from './TEMP_FLOOR_MAPS.json';
import TEMP_FLOOR_MAPS from './TEMP_FLOOR_MAPS_2.json';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

// todo: change json format from
// todo: restroomLocations -> restroomFacilities
// todo: to
// todo: restroomLocations -> genders -> restroomFacilities ??? -> DONE✅
// todo: or even
// todo: floors -> restroomLocations -> genders -> restroomFacilities ???

// todo (stretch): apply gesture handler to floor maps

const FIRST_FLOOR = '1F';

type FloorMapsScreenProps = {
  navigation: any;
  route: any;
};

const FloorMapsScreen = ({ navigation, route }: FloorMapsScreenProps) => {
  const { placeId, basicFloors } = route.params;

  const [floors, setFloors] = useState([]);
  const [currentFloorIndex, setCurrentFloorIndex] = useState(-1);
  const [restroomLocations, setRestroomLocations] = useState([]);
  const [currentRestroomLocationId, setCurrentRestroomLocationId] = useState<number | null>(null);
  const [floorMapImageDimensionInfo, setFloorMapImageDimensionInfo] = useState({ width: 0, height: 0 });
  const [filters, setFilters] = useState<string[]>([]);
  console.log('⭐️ filters:', filters);

  const firstRenderRef = useRef(true);
  const imageScaleRef = useRef(new Animated.Value(1)).current;
  const imageTranslateXRef = useRef(new Animated.Value(0)).current;

  const currentFloor = floors[currentFloorIndex];
  const currentRestroomLocation =
    restroomLocations[restroomLocations.findIndex((location) => location.locationId === currentRestroomLocationId)];
  // console.log('========');
  // console.log('currentFloor:', currentFloor);
  // console.log('currentRestroomLocation:', currentRestroomLocation);
  // console.log('floorMapImageDimensionInfo:', floorMapImageDimensionInfo);

  useEffect(() => {
    navigation?.setOptions({
      headerTitle: () => {
        const topFilters: string[] = [];
        basicFloors?.forEach((floor) => {
          const { restroomFeatures } = floor;
          restroomFeatures?.forEach((feature) => {
            const { gender, type } = feature;
            if (!topFilters.includes(gender)) {
              topFilters.push(gender);
            }
            if ((type === 'accessible' || type === 'baby_changing_station') && !topFilters.includes(type)) {
              topFilters.push(type);
            }
          });
        });
        console.log('topFilters:', topFilters);
        return (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ borderColor: 'red', borderWidth: 1 }}>
            {topFilters?.map((filter) => {
              console.log('topFilter:', filter);
              return (
                <Button
                  key={filter}
                  text={filter}
                  onPress={() => {
                    setFilters((prevFilters) => [...prevFilters, filter]);
                  }}
                  buttonStyle={{
                    backgroundColor: filters.includes(filter) ? colors.SECONDARY : colors.WHITE,
                    ...defaultStyles.shadow_dark,
                  }}
                />
              );
            })}
          </ScrollView>
        );
      },
    });
  }, [filters]);

  useEffect(() => {
    setFloors(TEMP_FLOOR_MAPS.floors);
    setRestroomLocations(TEMP_FLOOR_MAPS.restroomLocations);

    const firstFloorIndex = TEMP_FLOOR_MAPS.floors.findIndex((floor) => floor.name === FIRST_FLOOR);
    //  && TEMP_FLOOR_MAPS.floors[firstFloorIndex].floorMapRestroomLocations !== null
    if (firstFloorIndex !== -1) {
      setCurrentFloorIndex(firstFloorIndex);
    } else {
      setCurrentFloorIndex(0);
    }
  }, []);

  useEffect(() => {
    // * return on initial render
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    // * get dimensions of image
    // console.log(currentFloorIndex, 'floorMapImageUrl:', currentFloor.floorMapImageUrl);
    Image.getSize(currentFloor.floorMapImageUrl, (width, height) => {
      // console.log('width:', width, 'height', height);
      setFloorMapImageDimensionInfo({ width, height });
    });

    imageScaleRef.setValue(1);
  }, [currentFloorIndex]);

  // ! don't need this function? just use onPressRestroomLocation?
  const selectRestroomLocation = (locationId: number) => {
    setCurrentRestroomLocationId(locationId);
  };

  const deselectRestroomLocation = () => {
    setCurrentRestroomLocationId(null);
  };

  const onPressFloorButton = (floorIndex: number) => {
    // * return if already on that particular floor
    if (currentFloorIndex === floorIndex) {
      return;
    }
    // * if currently has a selected restroom location, deselect that location
    if (currentRestroomLocationId !== null) {
      deselectRestroomLocation();
    }

    setCurrentFloorIndex(floorIndex);
  };

  const onPressRestroomLocation = (locationId: number) => {
    selectRestroomLocation(locationId);
  };

  const onPinchImage = Animated.event([{ nativeEvent: { scale: imageScaleRef } }], { useNativeDriver: true });

  const onPanImage = Animated.event([{ nativeEvent: { translationX: imageTranslateXRef } }], {
    // listener: (event) => console.log('Hello', event.nativeEvent),
    useNativeDriver: true,
  });

  return (
    <Screen style={styles.wrapper}>
      {currentRestroomLocationId !== null && (
        <RestroomLocationInfoModal
          titleText={currentRestroomLocation.locationDescriptor || `near ${currentRestroomLocation.nearbyPlace}`}
          restroomLocationImageUrl={currentRestroomLocation.mainImageUrl} // ! temp value
          genders={currentRestroomLocation.genders}
          // isVisible={currentRestroomLocationId !== null}
          // onClose={() => setCurrentRestroomLocationId(null)}
        />
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_floor_buttons_content_wrapper}
        style={styles.horizontal_scrollable_floor_buttons_wrapper}
      >
        {floors.map((floor, index) => {
          const { name, floorMapRestroomLocations } = floor;
          console.log('floorMapRestroomLocations:', floorMapRestroomLocations);
          const isCurrentFloor = currentFloorIndex === index;

          return (
            <Button
              key={name}
              text={name}
              // buttonType={isCurrentFloor ? 'contained' : 'outlined'}
              onPress={() => onPressFloorButton(index)}
              textStyle={{ fontWeight: 'bold' }}
              buttonStyle={[
                styles.floor_button_wrapper,
                {
                  backgroundColor: isCurrentFloor ? colors.PRIMARY : colors.GRAY_LINE_1,
                  opacity: !isCurrentFloor && floorMapRestroomLocations === null ? 0.4 : 1,
                },
              ]}
            />
          );
        })}
      </ScrollView>

      <View
        style={{
          // flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          height: 350,
          borderColor: 'red',
          borderWidth: 1,
        }}
      >
        {/* <Pressable
          // onPress={({ nativeEvent }) => {
          //   const { locationX, locationY, pageX, pageY } = nativeEvent;
          //   console.log('locationX', locationX, 'locationY', locationY, 'pageX', pageX, 'pageY', pageY);
          // }}
          style={{ borderColor: 'green', borderWidth: 1 }}
        > */}
        <ImageBackground
          source={{ uri: currentFloor?.floorMapImageUrl }}
          style={{
            height: floorMapImageDimensionInfo.height,
            width: floorMapImageDimensionInfo.width,
            // transform: [{ scale: imageScaleRef }, { translateX: imageTranslateXRef }],
          }}
        >
          {currentFloor?.floorMapRestroomLocations?.map((location, index) => {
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
                  buttonType={currentRestroomLocationId === locationId ? 'contained' : 'outlined'}
                  onPress={() => onPressRestroomLocation(locationId)}
                  buttonStyle={{
                    // alignSelf: 'flex-start',
                    // transform: [{ translateX: x }, { translateY: y }],
                    // backgroundColor: 'red',
                    padding: 9,
                    borderColor: colors.RED,
                    borderWidth: 3,
                  }}
                />
              </View>
              // <IconButton
              //   key={index}
              //   icon={'add'}
              //   onPress={() => onPressRestroomLocation(locationId)}
              //   buttonStyle={{
              //     alignSelf: 'flex-start',
              //     transform: [{ translateX: x }, { translateY: y }],
              //     backgroundColor: 'red',
              //   }}
              // />
            );
          })}
        </ImageBackground>
        {/* </Pressable> */}
      </View>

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
              source={{ uri: currentFloor?.floorMapImageUrl }}
              style={{
                height: floorMapImageDimensionInfo.height,
                width: floorMapImageDimensionInfo.width,
                transform: [{ scale: imageScaleRef }, { translateX: imageTranslateXRef }],
              }}
            />
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler> */}

      <View style={styles.bottom_text_wrapper}>
        <Text>
          {currentFloor?.floorMapRestroomLocations === null
            ? 'No restrooms on this floor'
            : 'Select a restroom location'}
        </Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  horizontal_scrollable_floor_buttons_content_wrapper: {
    paddingHorizontal: 12,
  },
  horizontal_scrollable_floor_buttons_wrapper: {
    flexGrow: 0,
    paddingVertical: 12,
  },
  floor_button_wrapper: {
    height: 48,
    width: 48,
    marginHorizontal: 4,
    paddingVertical: 0,
    paddingHorizontal: 0,
    // borderRadius: 24,
  },

  bottom_text_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 5,
  },
});

export default FloorMapsScreen;
