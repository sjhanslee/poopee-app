import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, StyleSheet, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import MapView, { MapPressEvent, Marker, MarkerPressEvent } from 'react-native-maps';
import { IconButton, Text } from '@atoms';
import { ListCard } from '@molecules';
import { Coordinates, CurrentTime, OpeningHours } from '@types';
import { DEVICE_HEIGHT, colors, defaultStyles, isAndroid } from '@constants';
import { useTranslation } from '@hooks';
import { getOpenStatus } from '@utils';
// import { getPlaceFullName } from '@utils';
// import BlueMarkerImage from '@images/map_marker_blue.png';

// todo: add MapView's initialRegion if necessary (just found out that omitting initialRegion shows South Korea as initial region)
// todo: uncomment timeout-related code in onPressLocationButton if necessary in preventing spamming press action
// todo: add timeout & clearout to animateToCurrentLocation for situations where the user wants to stop animation by touching on the screen

// let timeoutId: NodeJS.Timeout;
// const MARKER_HEIGHT = 26.4; // 66 // ! delete
// const MAP_CARD_HEIGHT = 260; // ! rough estimate (150 + 87.3 + 16 marginBottom = 253.3)
// const MAP_CARD_HEIGHT = 275;
const isLongScreen = DEVICE_HEIGHT > 750;

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  userCoordinates: Coordinates | null;
  cardType: 'search_map' | 'admin_map';
  isAnimatingToUserCoordinates: boolean;
  isVisible: boolean;
  isAdmin?: boolean;
  currentTime: CurrentTime;
  latitudeDelta?: number | null;
  getUserCoordinates: () => void;
  onPressPlaceCard: (place: any) => void;
  onRegionChangeComplete?: (region, details) => void;
  // ! delete
  // longitudeDelta?: number | null;
}

const MapContent = ({
  places,
  userCoordinates,
  cardType,
  isAnimatingToUserCoordinates,
  isVisible,
  isAdmin,
  currentTime,
  latitudeDelta = 0, // AdminScreen won't have latitudeDelta
  getUserCoordinates,
  onPressPlaceCard,
  onRegionChangeComplete,
}: // ! delete
// longitudeDelta,
MapContentProps) => {
  const { t } = useTranslation();

  const [selectedPlaceId, setSelectedPlaceId] = useState(''); // todo: change initial value to null instead of ''
  // console.log('selectedPlaceId:', selectedPlaceId);
  const [mapHeight, setMapHeight] = useState<number>(0);

  const mapRef = useRef(null);
  // const markerScales = useRef(
  //   places.map(() => {
  //     return new Animated.Value(1);
  //   }),
  // ).current;
  const markerScales = useRef([]).current;

  // useEffect(() => {
  //   console.log('places', JSON.stringify(places, null, 2), 'places.length', places.length);
  //   if (places.length > 0) {
  //     markerScales.length = 0; // Clear the existing values
  //     markerScales.push(...places.map(() => new Animated.Value(1)));
  //   }
  // }, [places]);

  useEffect(() => {
    if (places.length > 0) {
      const scales = places.map(() => new Animated.Value(1));
      markerScales.splice(0, markerScales.length, ...scales);
    }
  }, [places, markerScales]);

  const isPlaceSelected = selectedPlaceId !== '';
  const selectedPlaceIndex = places.findIndex((place) => place._id === selectedPlaceId);
  const selectedPlace = places[selectedPlaceIndex];

  useEffect(() => {
    if (userCoordinates && isAnimatingToUserCoordinates) {
      animateToCurrentLocation();
    }
  }, [userCoordinates, isAnimatingToUserCoordinates]);

  // ! delete
  // const getUserLocation = () => {
  //   console.log('🧭 getUserLocation:');
  // };

  // const getCircularMarkerColor = (placeGeneralCategory: string) => {
  //   switch (placeGeneralCategory) {
  //     case 'public':
  //       // return colors.GREEN;
  //       // return '#66ff66';
  //       // return '#00cc00';
  //       return '#85e085';
  //     // return '#00e600';
  //     case 'food_and_drink':
  //       return '#33ccff';
  //     // return colors.PRIMARY;
  //     // return colors.DANGER;
  //     case 'shopping':
  //       return '#ff6666';
  //     // return colors.RED;
  //     // return colors.PRIMARY;
  //     case 'transportation':
  //       return colors.MEDIUM_GRAY;
  //     // return colors.BLUE;
  //     case 'arts_and_entertainment':
  //       return colors.PURPLE;
  //     case 'other':
  //       // return colors.WHITE;
  //       return colors.MEDIUM_GRAY;
  //     default:
  //       return colors.SECONDARY;
  //   }
  // };

  const animateMarker = (index: number) => {
    Animated.spring(markerScales[index], {
      toValue: 2, // 1.5
      useNativeDriver: true,
    }).start();
    // Animated.timing(markerScales[index], {
    //   toValue: 1.5,
    //   duration: 300,
    //   useNativeDriver: true,
    // }).start();
  };

  // Reset the marker's scale when it's deselected
  const resetMarker = (index: number) => {
    // console.log('resetMarker:', index);
    Animated.spring(markerScales[index], {
      toValue: 1,
      useNativeDriver: true,
    }).start();
    // Animated.timing(markerScales[index], {
    //   toValue: 1,
    //   duration: 300,
    //   useNativeDriver: true,
    // }).start();
  };

  const onLayoutMap = (event: any) => {
    const { height } = event.nativeEvent.layout;
    setMapHeight(height);
  };

  const onPressMarker = async (event: MarkerPressEvent, placeId: string) => {
    // console.log('onPressMarker:', placeId);
    // * Do nothing if the same marker is pressed again
    if (selectedPlaceId === placeId) {
      return;
    }
    // * Deselect the previously selected marker
    if (selectedPlaceId !== '') {
      resetMarker(selectedPlaceIndex);
      // ! delete
      // Animated.timing(markerScales[selectedPlaceIndex], {
      //   toValue: 1, // Set the initial scale value (normal size)
      //   duration: 300,
      //   useNativeDriver: true,
      // }).start();
    }
    // * Select the new marker
    setSelectedPlaceId(placeId);
    const index = places.findIndex((place) => place._id === placeId);
    animateMarker(index);
    // ! delete
    // Animated.timing(markerScales[index], {
    //   toValue: 1.5,
    //   duration: 300,
    //   useNativeDriver: true,
    // }).start();

    // * ChatGPT helped me - 4/18/2023
    const { latitude, longitude }: Coordinates = event.nativeEvent.coordinate;
    const { x, y } = await mapRef.current?.pointForCoordinate({ latitude, longitude });

    // Calculate new latitude and longitude for the center of the map - 3/5/2024
    const newLatitude = latitude - latitudeDelta / (isLongScreen ? 5 : 4);

    // * if marker is located behind ListCard component (i.e. bottom part of screen), animate to marker coordinates
    if (y > mapHeight / 2) {
      // if (y > mapHeight - MAP_CARD_HEIGHT) {
      mapRef.current?.animateToRegion(
        { latitude: newLatitude, longitude },
        // { latitude: latitude - latitudeDelta / 5, longitude, latitudeDelta, longitudeDelta }, // ! not sure why "latitudeDelta / 5" gives me the desired result but will keep this for now - 6/30/2023
        500,
      );
    }
  };

  // map height = DEVICE_HEIGHT - (StatusBar + Header + TabBar + BOTTOM_INSET)
  const onPressMap = (event: MapPressEvent) => {
    // console.log('onPressMap:');
    // console.log('onPressMap:', JSON.stringify(event.nativeEvent.position, null, 2));
    // * if there is no selected place id OR if selecting another place while there is a selected place id, return
    if (!selectedPlaceId || event.nativeEvent.action === 'marker-press') {
      return;
    }
    // * deselect selectedPlaceId
    setSelectedPlaceId('');
    resetMarker(selectedPlaceIndex);
    // ! delete
    // Animated.timing(markerScales[selectedPlaceIndex], {
    //   toValue: 1,
    //   duration: 300,
    //   useNativeDriver: true,
    // }).start();
  };

  // ! temp
  // const onPressMapMarker = (event: MarkerPressEvent) => {
  //   console.log('onPressMapMarker:', JSON.stringify(event.nativeEvent.position, null, 2));
  // };

  // ! temp
  // const onSelectMarker = (event: MarkerSelectEvent) => {
  //   console.log('onSelectMarker:', JSON.stringify(event.nativeEvent.position, null, 2));
  // };

  const alertUserToGrantPermission = () => {
    Alert.alert(
      t('map_content.no_location_permission_alert_title'),
      t('map_content.no_location_permission_alert_message'),
      [
        { text: t('common.go_to_settings'), onPress: openSettings },
        { text: t('common.no_thanks'), style: 'cancel' },
      ],
    );
  };

  const onPressLocationButton = () => {
    if (userCoordinates) {
      getUserCoordinates(); // get user's coordinates (and setSearchRegion for SearchScreen only)
      // clearTimeout(timeoutId);
      // timeoutId = setTimeout(() => {
      //   getUserCoordinates(); // get user's coordinates
      // }, 200);
    } else {
      alertUserToGrantPermission();
    }
  };

  const animateToCurrentLocation = useCallback(() => {
    mapRef.current?.animateToRegion(
      { ...userCoordinates, latitudeDelta: isAdmin ? 0.1 : 0.0051902, longitudeDelta: isAdmin ? 0.1 : 0.0058368 },
      1000,
    );
    // mapRef.current?.animateToRegion({ ...userCoordinates, latitudeDelta: 0.1, longitudeDelta: 0.1 }, 1000); // ! temp // latitudeDelta: 0.011902, longitudeDelta: 0.08368
    // mapRef.current?.animateToRegion({ ...userCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 }, 1000); // ! temporarily commented out // latitudeDelta: 0.011902, longitudeDelta: 0.08368
  }, [userCoordinates]);

  // const getOpenClosedState = (openingHours: OpeningHours) => {
  //   console.log('getOpenClosedState currentTime?.time:', currentTime?.time);
  //   const timeRangesForYesterday =
  //     openingHours.days[currentTime?.day === 0 ? 6 : currentTime?.day - 1]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '00:00' } OR null
  //   // console.log('ListCard timeRangesForYesterday:', timeRangesForYesterday);
  //   // const timeRangesForYesterday = openingHours.days[1]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '00:00' } OR null
  //   const finalTimeRangeForYesterday =
  //     timeRangesForYesterday !== null ? timeRangesForYesterday[timeRangesForYesterday.length - 1] : null;
  //   const isPlaceOpenPastMidnightFromYesterday =
  //     finalTimeRangeForYesterday?.openTime > finalTimeRangeForYesterday?.closeTime;

  //   const timeRangesForToday = openingHours?.days[currentTime?.day]?.timeRanges ?? null; // { openTime: '00:00', closeTime: '00:00' } OR null
  //   // console.log('ListCard timeRangesForToday:', timeRangesForToday);
  //   const isClosedToday = timeRangesForToday !== null && timeRangesForToday.length === 0;
  //   const hasTwoOrMoreTimeRangesForToday = timeRangesForToday !== null && timeRangesForToday.length > 1;
  //   const firstTimeRangeForToday = timeRangesForToday !== null ? timeRangesForToday[0] : null;
  //   const secondTimeRangeForToday = timeRangesForToday !== null ? timeRangesForToday[1] : null;

  //   // * for places where timeRanges are null, just return 'open' since we want the marker to have opacity of 1
  //   if (timeRangesForYesterday === null || timeRangesForToday === null) return 'null';
  //   // * if place is open past midnight from yesterday's final time range & isn't closed yet
  //   if (isPlaceOpenPastMidnightFromYesterday && currentTime?.time < finalTimeRangeForYesterday.closeTime) return 'open';
  //   // * if place is closed for the day
  //   if (isClosedToday) return 'closed';
  //   // * if place is open more than once for the day
  //   if (hasTwoOrMoreTimeRangesForToday) {
  //     // * 1️⃣ before first openTime
  //     if (currentTime?.time < firstTimeRangeForToday.openTime) {
  //       return 'closed';
  //     } else if (
  //       firstTimeRangeForToday.openTime <= currentTime?.time &&
  //       currentTime?.time < firstTimeRangeForToday.closeTime
  //     ) {
  //       // * 2️⃣ during first opening hours
  //       return 'open';
  //     } else if (
  //       firstTimeRangeForToday.closeTime <= currentTime?.time &&
  //       currentTime?.time < secondTimeRangeForToday.openTime
  //     ) {
  //       // * 3️⃣ after first closeTime, before second openTime
  //       return 'closed';
  //     } else if (
  //       secondTimeRangeForToday.openTime <= currentTime?.time &&
  //       currentTime?.time < secondTimeRangeForToday.closeTime
  //     ) {
  //       // * 4️⃣ during second opening hours
  //       return 'open';
  //     } else if (secondTimeRangeForToday.openTime > secondTimeRangeForToday.closeTime) {
  //       // * 5️⃣ if place is open past midnight
  //       return 'open';
  //     } else {
  //       // * 6️⃣ after second closeTime
  //       return 'closed';
  //     }
  //   }

  //   // * standard, place has one time range for the day
  //   // * 1️⃣ before openTime
  //   if (currentTime?.time < firstTimeRangeForToday.openTime) {
  //     // if place opens within 15min
  //     return 'closed';
  //   } else if (
  //     firstTimeRangeForToday.openTime <= currentTime?.time &&
  //     currentTime?.time < firstTimeRangeForToday.closeTime
  //   ) {
  //     // * 2️⃣ during opening hours
  //     return 'open';
  //   } else if (firstTimeRangeForToday.openTime > firstTimeRangeForToday.closeTime) {
  //     // * 3️⃣ if place is open past midnight
  //     return 'open';
  //   } else {
  //     // * 4️⃣ after closeTime
  //     return 'closed';
  //   }
  //   // if (isClosedToday) return 'temporarily_closed';
  //   // if (isClosedToday) return 'permanently_closed';
  // };

  return (
    <View
      // style={[styles.map_content_wrapper, { display: 'none', zIndex: isPlaceSelected ? 1 : 0 }]} // ! delete
      style={[
        styles.map_content_wrapper,
        {
          display: isVisible ? 'flex' : 'none',
          flex: isAndroid ? 0 : 1, // * added for android - 3/6/2023
          zIndex: isPlaceSelected ? 1 : 0,
        },
      ]}
    >
      <MapView
        ref={mapRef}
        // initialRegion={{ ...userCoordinates, latitudeDelta: 0.3, longitudeDelta: 0.3 }}
        // initialRegion={{ ...userCoordinates, latitudeDelta: 50, longitudeDelta: 50 }}
        // initialRegion={{ latitude: 40.735927, longitude: -73.990302, latitudeDelta: 0.3, longitudeDelta: 0.3 }}
        // initialRegion={
        //   isAndroid ? { latitude: 40.735927, longitude: -73.990302, latitudeDelta: 50, longitudeDelta: 50 } : undefined
        // }
        // region={}
        loadingEnabled
        // followsUserLocation
        showsUserLocation
        showsMyLocationButton={false}
        // showsPointsOfInterest={false}
        // onMapReady={() => getUserLocation()}
        // onTouchStart={() => console.log('START')}
        onLayout={onLayoutMap}
        onPress={(event) => onPressMap(event)}
        // onMarkerPress={(event) => onPressMapMarker(event)}
        // onDoublePress={() => {
        //   console.log('DOUBLE TAP');
        // }}
        onMarkerSelect={(event) => {
          // console.log('onMarkerSelect', JSON.stringify(event.nativeEvent.position, null, 2));
        }}
        // onMarkerDeselect={() => console.log('marker deselect')}
        // onTouchMove={() => console.log('MOVE')}
        // onPanDrag={() => console.log('DRAG')}
        // onRegionChangeComplete={() => console.log('✅ ✅ ✅ onRegionChangeComplete ✅ ✅ ✅')}
        // onRegionChangeComplete={(region, details) => onRegionChangeComplete(region, details)}
        onRegionChangeComplete={onRegionChangeComplete}
        loadingIndicatorColor={colors.PRIMARY}
        loadingBackgroundColor={colors.BLUE}
        // loadingIndicatorColor={colors.SECONDARY}
        // loadingBackgroundColor={colors.BACKGROUND}
        compassOffset={{ x: -8, y: 130 }} // { x: -8, y: 50 } // y: 100
        style={styles.map}
        // customMapStyle={mapStyles2}
      >
        {/* {!isProduction && userCoordinates && (
          <Marker // * TEMP MARKER
            coordinate={userCoordinates}
            // pinColor={colors.SECONDARY}
          />
        )} */}
        {places.map((place, index) => {
          // console.log('place:', index, 'markerScales[index]', markerScales, markerScales[index]);
          const {
            _id,
            // name,
            // areaName,
            // generalCategory,
            // specificCategory,
            coordinates,
            reviewState, // ! AdminScreen
            publishState, // ! AdminScreen
            // imageUrls,
            // mainImageUrl,
            openingHours,
            // restroomImages,
            // imageCount, // ! AdminScreen
            // restroomFeatures,
            // locationCount,
            // cheapestItem, // ! SearchScreen
            // itemCount, // ! AdminScreen
            // createdAt, // ! wip
            // updatedAt,
          } = place;

          // console.log('reviewState:', reviewState);
          // console.log('publishState:', publishState);
          const isApprovedPlace: boolean = reviewState === 'approved' && publishState === 'published';
          const isApprovedPlaceWithSuggestedEdits: boolean = reviewState === 'pending' && publishState === 'published';
          const isPendingPlace: boolean = reviewState === 'pending' && publishState === 'pending';
          // const placeName = getPlaceFullName(name, areaName);
          // console.log(placeName, '_id:', _id);

          const markerScale = markerScales.length > 0 ? markerScales[index] : new Animated.Value(1);
          // const openStatus = getOpenClosedState(openingHours);
          const openStatus = getOpenStatus(openingHours);

          return (
            <Marker // ! I wanna use this one
              key={_id}
              // title={placeName} // * part of native callout
              // description={specificCategory} // * part of native callout
              // image={BlueMarkerImage}
              coordinate={coordinates}
              // anchor={{ x: 0.5, y: 1 }} // ! google maps only
              // centerOffset={{ x: 0, y: -MARKER_HEIGHT / 2 }} // todo: uncomment when working on marker scale animation
              // centerOffset={{ x: 0, y: 0 }} // todo: delete when working on marker scale animation
              // centerOffset={{ x: 0, y: selectedPlaceId === _id ? (-MARKER_HEIGHT * 1.5) / 2 : -MARKER_HEIGHT / 2 }}
              // pinColor={colors.PRIMARY} // ! only for default marker (not for custom marker)
              onPress={(event) => onPressMarker(event, _id)}
              hitSlop={{ top: 100, bottom: 100, left: 100, right: 100 }} // ! doesn't work - 6/18/2023
              // onSelect={(event) => onSelectMarker(event)}
              // onCalloutPress={() => onPressPlaceCard(place)}
              style={{ padding: 12 }}
            >
              <Animated.View
                style={[
                  styles.circular_marker,
                  {
                    backgroundColor: !isAdmin
                      ? colors.PRIMARY
                      : isApprovedPlace // // added `!isAdmin` to make approved places with suggested edits BLUE in SearchScreen
                      ? colors.BLUE
                      : isApprovedPlaceWithSuggestedEdits
                      ? colors.PURPLE
                      : isPendingPlace
                      ? colors.ORANGE
                      : colors.RED,
                    // backgroundColor:
                    //   !isAdmin && index % 2 === 0
                    //     ? colors.PRIMARY
                    //     : index % 2 !== 0
                    //     ? colors.SECONDARY
                    //     : isApprovedPlace // // added `!isAdmin` to make approved places with suggested edits BLUE in SearchScreen
                    //     ? colors.BLUE
                    //     : isApprovedPlaceWithSuggestedEdits
                    //     ? colors.PURPLE
                    //     : isPendingPlace
                    //     ? colors.ORANGE
                    //     : colors.RED,
                    // backgroundColor: !isAdmin
                    //   ? getCircularMarkerColor(generalCategory)
                    //   : // ? colors.PRIMARY
                    //   isApprovedPlace // // added `!isAdmin` to make approved places with suggested edits BLUE in SearchScreen
                    //   ? colors.BLUE
                    //   : isApprovedPlaceWithSuggestedEdits
                    //   ? colors.PURPLE
                    //   : isPendingPlace
                    //   ? colors.ORANGE
                    //   : colors.RED,
                    // borderColor: colors.WHITE,
                    // borderColor: !isAdmin && openStatus === 'open' ? colors.SECONDARY : colors.WHITE,
                    // borderColor: !isAdmin && index % 2 === 0 ? colors.SECONDARY : colors.MEDIUM_GRAY,
                    borderColor: !isAdmin ? colors.SECONDARY : colors.WHITE,
                    ...defaultStyles.shadow_light,
                    transform: [{ scale: markerScale || 1 }],
                    // opacity: index % 2 === 0 ? 1 : 0.3,
                    opacity:
                      openStatus === 'opens_soon' || openStatus === 'open' || openStatus === 'closes_soon' ? 1 : 0.4,
                  },
                ]}
              />
            </Marker>

            // <Marker // ! this is marker-shaped
            //   key={_id}
            //   // title={placeName} // * part of native callout
            //   // description={specificCategory} // * part of native callout
            //   // image={BlueMarkerImage}
            //   coordinate={coordinates}
            //   // anchor={{ x: 0.5, y: 1 }} // ! google maps only
            //   centerOffset={{ x: 0, y: -MARKER_HEIGHT / 2 }} // todo: uncomment when working on marker scale animation
            //   // centerOffset={{ x: 0, y: -tempMarkerHeight / 2 }} // todo: delete when working on marker scale animation
            //   // centerOffset={{ x: 0, y: selectedPlaceId === _id ? (-MARKER_HEIGHT * 1.5) / 2 : -MARKER_HEIGHT / 2 }}
            //   // pinColor={colors.PRIMARY} // ! only for default marker (not for custom marker)
            //   onPress={(event) => onPressMarker(event, _id)}
            //   // onSelect={(event) => onSelectMarker(event)}
            //   // onCalloutPress={() => onPressPlaceCard(place)}
            //   // style={{ ...defaultStyles.shadow_dark }}
            // >
            //   <Animated.Image
            //     source={
            //       isApprovedPlace
            //         ? BlueMarkerImage
            //         : isApprovedPlaceWithSuggestedEdits
            //         ? BlueMarkerImage // todo: change to PurpleMarkerImage
            //         : isPendingPlace
            //         ? BlueMarkerImage // todo: change to OrangeMarkerImage
            //         : BlueMarkerImage // todo: change to something else
            //     }
            //     // style={[styles.marker, { transform: [{ scale: selectedPlaceId === _id ? markerScale : 1 }] }]}
            //     // style={[styles.marker, { transform: [{ scale: markerScale }] }]}
            //     style={[
            //       styles.marker,
            //       isAdmin && {
            //         tintColor: isApprovedPlace
            //           ? null
            //           : isApprovedPlaceWithSuggestedEdits
            //           ? colors.PURPLE
            //           : isPendingPlace
            //           ? colors.ORANGE
            //           : colors.SECONDARY,
            //       },
            //       // { transform: [{ scale: markerScales[index] }] },
            //       { transform: [{ scale: markerScale }] },
            //       // { transform: [{ scale: selectedPlaceId === _id ? markerScale : 1 }] },
            //     ]}
            //     // style={[
            //     //   styles.marker,
            //     //   isAdmin && {
            //     //     tintColor: isApprovedPlace
            //     //       ? null
            //     //       : isApprovedPlaceWithSuggestedEdits
            //     //       ? colors.PURPLE
            //     //       : isPendingPlace
            //     //       ? colors.ORANGE
            //     //       : colors.SECONDARY,
            //     //   },
            //     //   { width: tempMarkerWidth, height: tempMarkerHeight }, // todo: delete when working on marker scale animation
            //     //   selectedPlaceId === _id && { tintColor: colors.RED }, // ! delete
            //     // ]}
            //   />
            // </Marker>

            // <MapMarker
            //   key={_id}
            //   id={_id}
            //   coordinates={coordinates}
            //   isSelected={selectedPlaceId === _id}
            //   onPress={onPressMarker}
            //   // onPress={(event) => onPressMarker(event, _id)}
            // />
            // <Marker
            //   key={_id}
            //   title={placeName}
            //   description={specificCategory}
            //   coordinate={coordinates}
            //   onPress={() => onPressMarker(_id)}
            // >
            //   <Callout>
            //     <MapCard place={place} />
            //   </Callout>
            // </Marker>
          );
        })}
      </MapView>

      <IconButton
        icon={userCoordinates ? 'location' : 'location_disabled'}
        isFloating
        onPress={onPressLocationButton}
        iconStyle={{ tintColor: userCoordinates ? colors.DARK_GRAY : colors.DANGER }}
        buttonStyle={styles.user_location_button}
        pressableStyle={styles.user_location_button_pressable}
      />

      {isPlaceSelected && (
        <View style={styles.map_card_wrapper}>
          <ListCard
            place={selectedPlace}
            userCoordinates={userCoordinates}
            cardType={cardType}
            time={currentTime}
            onPress={() => onPressPlaceCard(selectedPlace)}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  map_content_wrapper: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: 'red',
  },
  map: {
    // position: 'absolute',
    height: '100%',
    width: '100%',
  },

  user_location_button: {
    backgroundColor: colors.WHITE,
  },
  user_location_button_pressable: {
    position: 'absolute',
    top: DEVICE_HEIGHT / 3, // 180, 120
    right: 8,
  },
  map_card_wrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },

  // ! delete
  // marker: {
  //   width: 20, // 50 or 20 // todo: uncomment when working on marker scale animation
  //   height: MARKER_HEIGHT, // 66 or 26.4 // todo: uncomment when working on marker scale animation
  //   // ...defaultStyles.shadow_dark,
  // },
  circular_marker: {
    width: 16,
    height: 16,
    // borderColor: colors.SECONDARY,
    borderWidth: 1,
    borderRadius: 8,
  },
});

export default MapContent;

// interface MapMarkerProps {
//   id: string;
//   coordinates: Coordinates;
//   isSelected: boolean;
//   onPress: (event: MarkerPressEvent, placeId: string) => Promise<void>;
// }

// const MapMarker: React.FC<MapMarkerProps> = ({ id, coordinates, isSelected, onPress }) => {
//   console.log('MapMarker:', id, isSelected);
//   const markerScale = useRef(new Animated.Value(1)).current;

//   // const markerStyle = {
//   //   transform: [{ scale: markerScale }],
//   // };

//   const handleMarkerPress = (event: MarkerPressEvent) => {
//     console.log('handleMarkerPress:');
//     Animated.spring(markerScale, {
//       toValue: isSelected ? 1 : 1.5,
//       useNativeDriver: true,
//     }).start();
//     onPress(event, id);
//   };

//   return (
//     <Marker
//       coordinate={coordinates}
//       // anchor={{ x: 0.5, y: 1 }} // ! google maps only
//       centerOffset={{ x: 0, y: -MARKER_HEIGHT / 2 }}
//       // centerOffset={{ x: 0, y: selectedPlaceId === _id ? (-MARKER_HEIGHT * 1.5) / 2 : -MARKER_HEIGHT / 2 }}
//       onPress={(event) => handleMarkerPress(event)}
//       // onSelect={(event) => onSelectMarker(event)}
//       style={{ ...defaultStyles.shadow_dark }}
//     >
//       <Animated.Image
//         source={BlueMarkerImage}
//         // style={[styles.marker, { transform: [{ scale: selectedPlaceId === _id ? markerScale : 1 }] }]}
//         style={[styles.marker, { transform: [{ scale: markerScale }] }]}
//       />
//     </Marker>
//   );
// };
