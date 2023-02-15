import React, { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { IconButton } from '@atoms';
import { ListCard } from '@molecules';
import { Coordinates } from '@types';
import { colors, defaultStyles } from '@constants';
// import { getPlaceFullName } from '@utils';
// import { useGeolocation } from '@hooks';
import { openSettings } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import { useGeolocation } from '@hooks';

// todo: uncomment timeout-related code in onPressLocationButton if necessary in preventing spamming press action
// todo: add timeout & clearout to animateToCurrentLocation for situations where the user wants to stop animation by touching on the screen
// todo: replace initialRegion prop with initialCoordinates?
// todo (stretch): animate marker to center area when it's initially on the bottom portion of the screen when it's pressed (so that the ListCard doesn't hide the marker)
// todo (stretch): make the selected place marker look different from the rest (make it bigger, change color, etc.)

let timeoutId: NodeJS.Timeout;

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  // initialRegion: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number }; // ! delete when ready
  initialCoordinates: Coordinates;
  cardType: 'search_map' | 'submissions_map';
  isVisible: boolean;
  onPressPlaceCard: (place: any) => void;
  //
  isLocationDisabled: boolean;
  // getGeolocation: () => void;
  getUserCoordinates: () => void;
  // isAnimationDisabled: boolean; // ! delete
  // setIsAnimationDisabled: any; // ! delete
  isAnimationEnabled: boolean;
  setIsAnimationEnabled: any;
}

const MapContent = ({
  places,
  // initialRegion, // ! delete when ready
  initialCoordinates,
  cardType,
  isVisible,
  onPressPlaceCard,
  //
  isLocationDisabled,
  // getGeolocation,
  getUserCoordinates,
  // isAnimationDisabled, // ! delete
  // setIsAnimationDisabled, // ! delete
  isAnimationEnabled,
  setIsAnimationEnabled,
}: MapContentProps) => {
  // ! temp testing code out
  // const { isLoading, errorMessage, coordinates, getGeolocation } = useGeolocation();
  // const { getGeolocation } = useGeolocation();
  // console.log('MapContent isLoading:', isLoading);
  // console.log('MapContent errorMessage:', errorMessage);
  // console.log('MapContent coordinates:', JSON.stringify(coordinates, null, 2));

  // console.log('MapContent initialRegion:', JSON.stringify(initialRegion, null, 2));
  console.log('🗺 MapContent initialCoordinates:', JSON.stringify(initialCoordinates, null, 2));
  const [selectedPlaceId, setSelectedPlaceId] = useState('');

  const mapRef = useRef(null);

  const isPlaceSelected = selectedPlaceId !== '';
  const selectedPlaceIndex = places.findIndex((place) => place._id === selectedPlaceId);
  const selectedPlace = places[selectedPlaceIndex];

  useEffect(() => {
    console.log(
      '🗺 MapContent useEffect isLocDis',
      isLocationDisabled,
      'isAniEna',
      isAnimationEnabled,
      // 'isAniDis', // ! delete
      // isAnimationDisabled, // ! delete
      'initCoords',
      JSON.stringify(initialCoordinates, null, 2),
    );

    // ! delete
    // if (isAnimationDisabled) {
    //   console.log('🗺 MapContent useEffect isAnimationDisabled === true, RETURN 🏁');
    //   return;
    // }
    if (!isAnimationEnabled) {
      console.log('🗺 MapContent useEffect isAnimationEnabled === false, RETURN 🏁');
      return;
    }
    if (!isLocationDisabled) {
      console.log('🗺 MapContent useEffect -> ANIMATE TO REGION isLocDis is true : ', isLocationDisabled);
      animateToCurrentLocation();
    }
    // if (!isLocationDisabled && initialCoordinates.latitude && initialCoordinates.longitude) {
    //   console.log('🗺 MapContent useEffect NOT 0, 0 -> ANIMATE TO REGION');
    //   animateToCurrentLocation();
    // }
    // ! delete code related to animating to default region
    // if (isLocationDisabled) {
    //   console.log('🗺0️⃣,0️⃣ MapContent useEffect 0,0 -> ANIMATE TO DEFAULT REGION');
    //   animateToCurrentLocation();
    // }
  }, [
    initialCoordinates,
    isLocationDisabled,
    // isAnimationDisabled, // ! delete
    isAnimationEnabled,
  ]);
  // }, [initialCoordinates.latitude, initialCoordinates.longitude]);

  const getUserLocation = () => {
    // console.log('🧭 getUserLocation:');
  };

  // const getInitialRegion = () => {
  //   console.log('MapContent getInitialRegion:');
  //   return { ...initialCoordinates, latitudeDelta: 0.09129671554403274, longitudeDelta: 0.066 };
  // };

  const onPressMarker = (placeId: string) => {
    setSelectedPlaceId(placeId);
  };

  const onPressMap = (e) => {
    // console.log('onPressMap', JSON.stringify(e.nativeEvent, null, 2));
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
    console.log('🗺🧭 onPressLocationButton isLocationDisabled: ', isLocationDisabled);
    if (isLocationDisabled) {
      alertUserToGrantPermission();
    } else {
      // setIsAnimationDisabled(false); // ! delete
      setIsAnimationEnabled(true);
      getUserCoordinates(); // get user's coordinates
      // clearTimeout(timeoutId);
      // timeoutId = setTimeout(() => {
      //   getUserCoordinates(); // get user's coordinates
      // }, 200);
    }
    // getGeolocation(); // ! delete
    // animateToCurrentLocation(); // ! delete // * animating to user's location
  };

  const animateToCurrentLocation = () => {
    console.log('🗺💨💘 MapContent animateToCurrentLocation:', JSON.stringify(initialCoordinates, null, 2));
    // mapRef.current?.animateToRegion({ ...coordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }, 1000); // ! temp
    // mapRef.current?.animateToRegion(initialRegion, 1000); // ! temporarily commented out
    mapRef.current?.animateToRegion(
      { ...initialCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 },
      1000,
    ); // ! temp
    // mapRef.current?.animateToRegion({ ...initialCoordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }, 5000); // ! temp
    // mapRef.current?.animateToRegion({ ...initialCoordinates, latitudeDelta: 50, longitudeDelta: 50 }, 5000); // ! temp
  };

  return (
    <View
      style={[styles.map_content_wrapper, { display: isVisible ? 'flex' : 'none', zIndex: isPlaceSelected ? 1 : 0 }]}
    >
      <MapView
        ref={mapRef}
        // initialRegion={{ ...coordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }} // ! temp
        // initialRegion={initialRegion} // ! temporarily commented out
        // initialRegion={{ ...initialCoordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }}
        // initialRegion={{ ...initialCoordinates, latitudeDelta: 0.015, longitudeDelta: 0.0121 }}
        // initialRegion={{ ...initialCoordinates, latitudeDelta: 1, longitudeDelta: 1 }}
        // initialRegion={{ ...initialCoordinates, latitudeDelta: 0.5, longitudeDelta: 0.5 }}
        initialRegion={{ ...initialCoordinates, latitudeDelta: 0.3, longitudeDelta: 0.3 }}
        // initialRegion={{ latitude: 40.735927, longitude: -73.990302, latitudeDelta: 0.3, longitudeDelta: 0.3 }}
        // initialRegion={{ ...initialCoordinates, latitudeDelta: 50, longitudeDelta: 50 }}
        // initialRegion={getInitialRegion()}
        // region={}
        loadingEnabled
        // followsUserLocation
        showsUserLocation
        // showsPointsOfInterest={false}
        onMapReady={() => getUserLocation()}
        // onTouchStart={() => console.log('START')}
        onMarkerDeselect={() => console.log('marker deselect')}
        onPress={onPressMap}
        // onTouchMove={() => console.log('MOVE')}
        // onPanDrag={() => console.log('DRAG')}
        // onRegionChangeComplete={(region) => onRegionChangeComplete(region)}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 100 }}
        style={styles.map}
        // customMapStyle={mapStyles2}
      >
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
        <Marker
          // * TEMP MARKER
          coordinate={initialCoordinates}
        />
      </MapView>

      <IconButton // * should only show if user granted location permission
        icon={isLocationDisabled ? 'location_disabled' : 'location'}
        onPress={onPressLocationButton}
        iconStyle={{ tintColor: isLocationDisabled ? colors.DANGER : colors.DARK_GRAY }}
        buttonStyle={styles.user_location_button}
      />

      {isPlaceSelected && (
        <View style={styles.map_card_wrapper}>
          <ListCard
            place={selectedPlace}
            // userCoordinates={{ latitude: initialRegion.latitude, longitude: initialRegion.longitude }}
            userCoordinates={initialCoordinates}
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
