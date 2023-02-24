import React, { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import MapView, { Marker } from 'react-native-maps';
import { IconButton } from '@atoms';
import { ListCard } from '@molecules';
import { Coordinates } from '@types';
import { colors, defaultStyles } from '@constants';
// import { getPlaceFullName } from '@utils';

// todo: add MapView's initialRegion if necessary (just found out that omitting initialRegion shows South Korea as initial region)
// todo: uncomment timeout-related code in onPressLocationButton if necessary in preventing spamming press action
// todo: add timeout & clearout to animateToCurrentLocation for situations where the user wants to stop animation by touching on the screen
// todo (stretch): animate marker to center area when it's initially on the bottom portion of the screen when it's pressed (so that the ListCard doesn't hide the marker)
// todo (stretch): make the selected place marker look different from the rest (make it bigger, change color, etc.)

let timeoutId: NodeJS.Timeout;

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
  // console.log('🗺 MapContent userCoords:', JSON.stringify(userCoordinates, null, 2));
  const [selectedPlaceId, setSelectedPlaceId] = useState('');

  const mapRef = useRef(null);

  const isPlaceSelected = selectedPlaceId !== '';
  const selectedPlaceIndex = places.findIndex((place) => place._id === selectedPlaceId);
  const selectedPlace = places[selectedPlaceIndex];

  useEffect(() => {
    console.log(
      '🗺 MapContent useEffect',
      'userCoords',
      JSON.stringify(userCoordinates, null, 2),
      'isAnimating',
      isAnimatingToUserCoordinates,
    );

    if (userCoordinates && isAnimatingToUserCoordinates) {
      console.log(
        '🗺 MapContent useEffect userCoordinates && isAnimatingToUserCoordinates -> ANIMATE TO REGION',
        JSON.stringify(userCoordinates, null, 2),
      );
      animateToCurrentLocation();
    }
  }, [userCoordinates, isAnimatingToUserCoordinates]);

  // const getUserLocation = () => {
  //   console.log('🧭 getUserLocation:');
  // };

  const onPressMarker = (placeId: string) => {
    setSelectedPlaceId(placeId);
  };

  const onPressMap = (e) => {
    if (e.nativeEvent.action === 'marker-press') return; // * do nothing if marker is pressed (onPressMarker is going to be called anyways)
    setSelectedPlaceId(''); // * deselect selectedPlaceId
  };

  const alertUserToGrantPermission = () => {
    console.log('🗺📣 MapContent alertUserToGrantPermission:');
    Alert.alert(
      'Go to settings and turn on location services (temp text)',
      'Please open settings to enable location services (temp text)',
      [
        {
          text: 'Go to Settings',
          // 여기서는 설정을 이용하지만, url 의 스킴을 이용해서 다른 앱으로 이동하는 것도 가능하다.
          // ex) tel://01000000000 혹은 sms://01000000000
          //  onPress: () => Linking.openSettings(),
          onPress: openSettings,
        },
        {
          text: 'No thanks',
          onPress: () => console.log('No Thanks Pressed'),
          style: 'cancel',
        },
      ],
    );
  };

  const onPressLocationButton = () => {
    console.log('🗺🧭 onPressLocationButton userCoords: ', JSON.stringify(userCoordinates, null, 2));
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

  const animateToCurrentLocation = () => {
    console.log('🗺💨💘 MapContent animateToCurrentLocation:', JSON.stringify(userCoordinates, null, 2));
    mapRef.current?.animateToRegion({ ...userCoordinates, latitudeDelta: 0.1, longitudeDelta: 0.1 }, 1000); // ! temp // latitudeDelta: 0.011902, longitudeDelta: 0.08368
    // mapRef.current?.animateToRegion({ ...userCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 }, 1000); // ! temporarily commented out // latitudeDelta: 0.011902, longitudeDelta: 0.08368
  };

  return (
    <View
      style={[styles.map_content_wrapper, { display: isVisible ? 'flex' : 'none', zIndex: isPlaceSelected ? 1 : 0 }]}
    >
      <MapView
        ref={mapRef}
        // initialRegion={{ ...userCoordinates, latitudeDelta: 0.3, longitudeDelta: 0.3 }}
        // initialRegion={{ ...userCoordinates, latitudeDelta: 50, longitudeDelta: 50 }}
        // initialRegion={{ latitude: 40.735927, longitude: -73.990302, latitudeDelta: 0.3, longitudeDelta: 0.3 }}
        // region={}
        loadingEnabled
        // followsUserLocation
        showsUserLocation
        // showsPointsOfInterest={false}
        // onMapReady={() => getUserLocation()}
        // onTouchStart={() => console.log('START')}
        onMarkerDeselect={() => console.log('marker deselect')}
        onPress={onPressMap}
        // onTouchMove={() => console.log('MOVE')}
        // onPanDrag={() => console.log('DRAG')}
        // onRegionChangeComplete={() => console.log('✅ ✅ ✅ onRegionChangeComplete ✅ ✅ ✅')}
        // onRegionChangeComplete={(region, details) => onRegionChangeComplete(region, details)}
        onRegionChangeComplete={onRegionChangeComplete}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 100 }}
        style={styles.map}
        // customMapStyle={mapStyles2}
      >
        {userCoordinates !== null && (
          <Marker // * TEMP MARKER
            coordinate={userCoordinates}
            pinColor={colors.BLUE}
          />
        )}
        {places.map((place) => {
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

          // const placeName = getPlaceFullName(name, areaName);
          // console.log(placeName, '_id:', _id);
          return (
            <Marker
              key={_id}
              // title={placeName} // * part of native callout
              // description={specificCategory} // * part of native callout
              // image={}
              coordinate={coordinates}
              // centerOffset={{ x: 1000, y: 1000 }}
              // calloutOffset={{ x: 0, y: -10 }}
              // pinColor={colors.BLUE}
              // onCalloutPress={() => onPressPlaceCard(place)}
              onPress={() => onPressMarker(_id)}
            />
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

const styles = StyleSheet.create({
  map_content_wrapper: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: 'dodgerblue',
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
    top: 180,
    right: 8,
    // right:
    // borderColor: 'red',
    // borderWidth: 5,
    backgroundColor: colors.WHITE,
    ...defaultStyles.shadow_dark,
  },
  map_card_wrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    ...defaultStyles.shadow_dark,
  },
});

export default MapContent;
