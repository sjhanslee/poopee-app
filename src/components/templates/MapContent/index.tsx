import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, StyleSheet, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import MapView, { MapPressEvent, Marker, MarkerPressEvent, MarkerSelectEvent } from 'react-native-maps';
import { IconButton } from '@atoms';
import { ListCard } from '@molecules';
import { Coordinates } from '@types';
import { colors, defaultStyles, isAndroid, isProduction } from '@constants';
import { useTranslation } from '@hooks';
// import { getPlaceFullName } from '@utils';
import MarkerImage from '@images/map_marker_blue.png';

// todo (after MVP): apply marker scale-related animation - 4/20/2023
// todo: add MapView's initialRegion if necessary (just found out that omitting initialRegion shows South Korea as initial region)
// todo: uncomment timeout-related code in onPressLocationButton if necessary in preventing spamming press action
// todo: add timeout & clearout to animateToCurrentLocation for situations where the user wants to stop animation by touching on the screen
// todo (stretch): animate marker to center area when it's initially on the bottom portion of the screen when it's pressed (so that the ListCard doesn't hide the marker)
// todo (stretch): make the selected place marker look different from the rest (make it bigger, change color, etc.)

let timeoutId: NodeJS.Timeout;
const MARKER_HEIGHT = 26.4; // 66
const MAP_CARD_HEIGHT = 260; // ! rough estimate (150 + 87.3 + 16 marginBottom = 253.3)

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  userCoordinates: Coordinates | null;
  cardType: 'search_map' | 'submissions_map';
  isAnimatingToUserCoordinates: boolean;
  isVisible: boolean;
  getUserCoordinates: () => void;
  onPressPlaceCard: (place: any) => void;
  onRegionChangeComplete?: (region, details) => void;
}

const MapContent = ({
  places,
  userCoordinates,
  cardType,
  isAnimatingToUserCoordinates,
  isVisible,
  getUserCoordinates,
  onPressPlaceCard,
  onRegionChangeComplete,
}: MapContentProps) => {
  const { t } = useTranslation();

  // console.log('🗺 ⭐️ MapContent userCoords:', JSON.stringify(userCoordinates, null, 2)); // ! delete
  const [selectedPlaceId, setSelectedPlaceId] = useState(''); // todo: change initial value to null instead of ''
  const [mapHeight, setMapHeight] = useState<number>(0);

  const mapRef = useRef(null);
  // const markerScale = useRef(new Animated.Value(1)).current;
  // const markerScales = useRef(
  //   places.map(() => {
  //     return new Animated.Value(1);
  //   }),
  // ).current;
  // const mapAnimation = new Animated.Value(0);

  const isPlaceSelected = selectedPlaceId !== '';
  const selectedPlaceIndex = places.findIndex((place) => place._id === selectedPlaceId);
  const selectedPlace = places[selectedPlaceIndex];

  // const markerInterpolation = places.map((place, index) => {
  //   const inputRange = [(index - 1) * ]
  // });

  useEffect(() => {
    // console.log(
    //   '🗺 1️⃣ MapContent uE',
    //   'USER_COORDS',
    //   JSON.stringify(userCoordinates, null, 2),
    //   'IS_ANIMATING',
    //   isAnimatingToUserCoordinates,
    // ); // ! delete
    if (userCoordinates && isAnimatingToUserCoordinates) {
      // console.log(
      //   '🗺 1️⃣ MapContent uE USER_COORDS && IS_ANIMATING -> ANIMATE TO REGION',
      //   JSON.stringify(userCoordinates, null, 2),
      // );

      animateToCurrentLocation();
    }
  }, [userCoordinates, isAnimatingToUserCoordinates]);

  // const getUserLocation = () => {
  //   console.log('🧭 getUserLocation:');
  // };

  const onLayoutMap = (event: any) => {
    // console.log('onLayoutMap:', JSON.stringify(event.nativeEvent, null, 2));
    const { height } = event.nativeEvent.layout;
    // console.log('onLayoutMap height:', height);
    setMapHeight(height);
  };

  const onPressMarker = async (event: MarkerPressEvent, placeId: string) => {
    // console.log('onPressMarker:', JSON.stringify(event.nativeEvent, null, 2));
    // * Do nothing if the same marker is pressed again
    if (selectedPlaceId === placeId) {
      // console.log('ALREADY SELECTED');
      return;
    }
    // * Deselect the previously selected marker
    if (selectedPlaceId !== '') {
      // console.log('DESELECTING PREVIOUS MARKER');
      // Animated.spring(markerScales[selectedPlaceIndex], {
      //   toValue: 1, // Set the initial scale value (normal size)
      //   // duration: 300,
      //   useNativeDriver: true,
      // }).start();
    }
    // * Select the new marker
    setSelectedPlaceId(placeId);
    // const index = places.findIndex((place) => place._id === placeId);
    // Animated.spring(markerScales[index], {
    //   toValue: 1.5,
    //   // duration: 300,
    //   useNativeDriver: true,
    // }).start();

    // * ChatGPT helped me - 4/18/2023
    const { latitude, longitude }: Coordinates = event.nativeEvent.coordinate;
    // console.log('onPressMarker latitude:', latitude, 'longitude:', longitude);
    const { x, y } = await mapRef.current?.pointForCoordinate({ latitude, longitude });
    // console.log('onPressMarker x:', x, 'y:', y);

    // if (y > mapHeight / 2) {
    // * if marker is located behind ListCard component (i.e. bottom part of screen), animate to marker coordinates
    if (y > mapHeight - MAP_CARD_HEIGHT) {
      mapRef.current?.animateToRegion({ latitude, longitude }, 500);
    }
  };

  // map height = DEVICE_HEIGHT - (StatusBar + Header + TabBar + BOTTOM_INSET)
  const onPressMap = (event: MapPressEvent) => {
    // console.log('onPressMap:', JSON.stringify(event.nativeEvent.position, null, 2));
    // * if marker located on bottom half of map is pressed, animate to marker
    // ! delete
    if (event.nativeEvent.action === 'marker-press') {
      // console.log('onPressMap marker press');
    }
    // * deselect selectedPlaceId
    else {
      setSelectedPlaceId('');
      // Animated.spring(markerScales[selectedPlaceIndex], {
      //   toValue: 1,
      //   // duration: 300,
      //   useNativeDriver: true,
      // }).start();
    }
  };

  // ! temp
  const onPressMapMarker = (event: MarkerPressEvent) => {
    // console.log('onPressMapMarker:', JSON.stringify(event.nativeEvent.position, null, 2));
  };

  // ! temp
  const onSelectMarker = (event: MarkerSelectEvent) => {
    // console.log('onSelectMarker:', JSON.stringify(event.nativeEvent.position, null, 2));
  };

  const alertUserToGrantPermission = () => {
    Alert.alert(
      t('map_content.no_location_permission_alert_title'),
      t('map_content.no_location_permission_alert_message'),
      [
        {
          text: t('common.go_to_settings'),
          // 여기서는 설정을 이용하지만, url 의 스킴을 이용해서 다른 앱으로 이동하는 것도 가능하다.
          // ex) tel://01000000000 혹은 sms://01000000000
          //  onPress: () => Linking.openSettings(),
          onPress: openSettings,
        },
        {
          text: t('common.no_thanks'),
          style: 'cancel',
        },
      ],
    );
  };

  const onPressLocationButton = () => {
    // console.log('🗺🧭 onPressLocationButton userCoords: ', JSON.stringify(userCoordinates, null, 2));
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
    // console.log('🗺💨💘 MapContent animateToCurrentLocation:', JSON.stringify(userCoordinates, null, 2));
    // mapRef.current?.animateToRegion({ ...userCoordinates, latitudeDelta: 0.1, longitudeDelta: 0.1 }, 1000); // ! temp // latitudeDelta: 0.011902, longitudeDelta: 0.08368
    mapRef.current?.animateToRegion({ ...userCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 }, 1000); // ! temporarily commented out // latitudeDelta: 0.011902, longitudeDelta: 0.08368
  }, [userCoordinates]);

  return (
    <View
      // style={[styles.map_content_wrapper, { display: 'none', zIndex: isPlaceSelected ? 1 : 0 }]}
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
        onMarkerPress={(event) => onPressMapMarker(event)}
        onMarkerSelect={(event) => {
          // console.log('onMarkerSelect', JSON.stringify(event.nativeEvent.position, null, 2));
        }}
        // onMarkerDeselect={() => console.log('marker deselect')}
        // onTouchMove={() => console.log('MOVE')}
        // onPanDrag={() => console.log('DRAG')}
        // onRegionChangeComplete={() => console.log('✅ ✅ ✅ onRegionChangeComplete ✅ ✅ ✅')}
        // onRegionChangeComplete={(region, details) => onRegionChangeComplete(region, details)}
        onRegionChangeComplete={onRegionChangeComplete}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 50 }} // { x: -8, y: 100 }
        style={styles.map}
        // customMapStyle={mapStyles2}
      >
        {!isProduction && userCoordinates && (
          <Marker // * TEMP MARKER
            coordinate={userCoordinates}
            // pinColor={colors.SECONDARY}
          />
        )}
        {places.map((place, index) => {
          // console.log('place:', JSON.stringify(place, null, 2));
          const {
            _id,
            name,
            areaName,
            generalCategory,
            specificCategory,
            coordinates,
            reviewState, // ! SubmissionsScreen
            imageUrls,
            mainImageUrl,
            restroomImages,
            imageCount, // ! SubmissionsScreen
            restroomFeatures,
            locationCount,
            cheapestItem, // ! SearchScreen
            itemCount, // ! SubmissionsScreen
            createdAt, // ! wip
            updatedAt,
          } = place;

          // ! temp -> delete
          // const tempMarkerWidth = selectedPlaceId === _id ? 50 : 25; // todo: fix buggy thing that occurs in real device when marker is selected/deselected
          // const tempMarkerHeight = selectedPlaceId === _id ? 66 : 33;
          const tempMarkerWidth = 25;
          const tempMarkerHeight = 33;
          // const tempMarkerWidth = selectedPlaceId === _id ? 50 : 20;
          // const tempMarkerHeight = selectedPlaceId === _id ? 66 : 26.4;

          // const placeName = getPlaceFullName(name, areaName);
          // console.log(placeName, '_id:', _id);
          return (
            <Marker // ! this one is main
              key={_id}
              // title={placeName} // * part of native callout
              // description={specificCategory} // * part of native callout
              // image={MarkerImage}
              coordinate={coordinates}
              // anchor={{ x: 0.5, y: 1 }} // ! google maps only
              // centerOffset={{ x: 0, y: -MARKER_HEIGHT / 2 }} // todo: uncomment when working on marker scale animation
              centerOffset={{ x: 0, y: -tempMarkerHeight / 2 }} // todo: delete when working on marker scale animation
              // centerOffset={{ x: 0, y: selectedPlaceId === _id ? (-MARKER_HEIGHT * 1.5) / 2 : -MARKER_HEIGHT / 2 }}
              // pinColor={colors.PRIMARY} // ! only for default marker (not for custom marker)
              onPress={(event) => onPressMarker(event, _id)}
              onSelect={(event) => onSelectMarker(event)}
              // onCalloutPress={() => onPressPlaceCard(place)}
              // style={{ ...defaultStyles.shadow_dark }}
            >
              <Animated.Image
                source={MarkerImage}
                // style={[styles.marker, { transform: [{ scale: selectedPlaceId === _id ? markerScale : 1 }] }]}
                // style={[styles.marker, { transform: [{ scale: markerScale }] }]}
                // style={[styles.marker, { transform: [{ scale: markerScales[index] }] }]}
                style={[
                  styles.marker,
                  { width: tempMarkerWidth, height: tempMarkerHeight }, // todo: delete when working on marker scale animation
                  selectedPlaceId === _id && { tintColor: colors.RED }, // ! delete
                ]}
              />
            </Marker>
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
      />

      {isPlaceSelected && (
        <View style={styles.map_card_wrapper}>
          <ListCard
            place={selectedPlace}
            userCoordinates={userCoordinates}
            cardType={cardType}
            onPress={() => onPressPlaceCard(selectedPlace)}
          />
        </View>
      )}
    </View>
  );
};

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
//         source={MarkerImage}
//         // style={[styles.marker, { transform: [{ scale: selectedPlaceId === _id ? markerScale : 1 }] }]}
//         style={[styles.marker, { transform: [{ scale: markerScale }] }]}
//       />
//     </Marker>
//   );
// };

const styles = StyleSheet.create({
  map_content_wrapper: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: 'red',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  map: {
    // position: 'absolute',
    height: '100%',
    width: '100%',
    // borderColor: 'red',
    // borderWidth: 5,
  },

  user_location_button: {
    position: 'absolute',
    top: 120, // 180
    right: 8,
    // right:
    // borderColor: 'red',
    // borderWidth: 5,
    backgroundColor: colors.WHITE,
  },
  map_card_wrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    ...defaultStyles.shadow_dark, // todo: fix warning "(ADVICE) View #755 of type RCTView has a shadow set but cannot calculate shadow efficiently. Consider setting a background color to fix this, or apply the shadow to a more specific component."
  },

  marker: {
    // width: 20, // 50 or 20 // todo: uncomment when working on marker scale animation
    // height: MARKER_HEIGHT, // 66 or 26.4 // todo: uncomment when working on marker scale animation
    // ...defaultStyles.shadow_dark,
    // borderColor: 'red',
    // borderWidth: 1,
  },
});

export default MapContent;
