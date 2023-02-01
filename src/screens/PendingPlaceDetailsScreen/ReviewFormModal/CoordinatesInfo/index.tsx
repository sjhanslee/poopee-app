import React, { useRef, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Button, IconButton } from '@components';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';
import BlueMapMarkerImage from '@images/map_marker.png';

// todo: try moving floating buttons and marker image inside MapView component -> toggling button's visibility state didn't work when inside MapView
// todo: the pointy part in Blue Marker seems to be significantly below the red pin (after one onRegionChangeComplete)
// ㄴ seems to not be a problem for real device (iPhone 7), perhaps only on simulator?
// todo: fix timer/interval-related warning that's showing occasionally (Warning: Can't perform a React state update on an unmounted component.)
// ㄴ not sure if CoordinatesInfo or PlaceInfo

const MILLION = 1000000;

type CoordinatesInfoProps = {
  coordinates: { latitude: number; longitude: number };
  setPlace: any;
  onPressNext: () => void;
};

const CoordinatesInfo = ({ coordinates, setPlace, onPressNext }: CoordinatesInfoProps) => {
  const [newCoordinates, setNewCoordinates] = useState({ latitude: 0, longitude: 0 });
  // const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [isMovingMarker, setIsMovingMarker] = useState(false);
  const [showBackToMostRecentCoordinatesButton, setShowBackToMostRecentCoordinatesButton] = useState(false);

  const mapRef = useRef(null);

  const toggleMovingMarkerState = () => {
    setIsMovingMarker((prevState) => !prevState);
  };

  // const getUserLocation = () => {
  // console.log('🧭 onMapReady getUserLocation:');
  // };

  const onRegionChangeComplete = (region: any) => {
    // console.log('onRegionChangeComplete region:', JSON.stringify(region, null, 2));
    const { latitude, longitude } = region;
    const roundedLatitude = Math.round(latitude * MILLION) / MILLION;
    const roundedLongitude = Math.round(longitude * MILLION) / MILLION;

    /* update newCoordinates state
      - initially wanted to update state only when isMovingMarker is true,
        but if the user presses on 'move marker' and 'done' without moving the map at all, there is a bug */
    setNewCoordinates({ latitude: roundedLatitude, longitude: roundedLongitude });

    // * show 'back to most recent coordinates' button (top right)
    if (!(coordinates.latitude === roundedLatitude && coordinates.longitude === roundedLongitude)) {
      setShowBackToMostRecentCoordinatesButton(true);
    }
  };

  const onPressBackToMostRecentCoordinates = () => {
    mapRef.current.animateToRegion(coordinates, 2000); // * animate to coordinates saved in ReviewFormModal -> place -> coordinates
    setShowBackToMostRecentCoordinatesButton(false); // * hide back button
  };

  const onPressMoveMarker = () => {
    toggleMovingMarkerState(); // * set isMovingMarker state to true
  };

  const onPressCancel = () => {
    toggleMovingMarkerState(); // * set isMovingMarker state back to false
  };

  const onPressDone = () => {
    // * if user has moved the map after toggling isMovingMarker state, update place.coordinates
    if (!(newCoordinates.latitude === 0 && newCoordinates.longitude === 0)) {
      setPlace((prevInfo) => ({ ...prevInfo, coordinates: newCoordinates })); // * update ReviewFormModal coordinates state
    }
    toggleMovingMarkerState(); // * set isMovingMarker state back to false
    setShowBackToMostRecentCoordinatesButton(false); // * hide back button
  };

  return (
    <View style={styles.coordinates_info_wrapper}>
      <MapView
        ref={mapRef}
        // * initialRegion should always be the place coordinates. should choose latitudeDelta/longitudeDelta that is zoomed in
        initialRegion={{ ...coordinates, latitudeDelta: 0.01, longitudeDelta: 0.01 }} // ! TEMP delta values
        // region={}
        loadingEnabled
        showsUserLocation
        // showsPointsOfInterest={false}
        // onMapReady={() => getUserLocation()}
        // onTouchStart={() => console.log('onTouchStart')}
        // onPanDrag={() => console.log('onPanDrag')}
        // onTouchMove={() => console.log('onTouchMove')}
        onRegionChangeComplete={onRegionChangeComplete}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 16 }}
        style={styles.map}
        // customMapStyle={mapStyles2}
      >
        <Marker
          coordinate={coordinates}
          // style={{ borderColor: 'blue', borderWidth: 5 }}
        />
      </MapView>

      {isMovingMarker && (
        <View pointerEvents={'none'}>
          <Image source={BlueMapMarkerImage} style={styles.blue_map_marker_image} />
        </View>
      )}

      <View style={styles.top_buttons_wrapper}>
        {isMovingMarker && (
          <Button
            text={'Cancel'}
            // iconRight={'gray_square'}
            // buttonShapeType={'rounded_corners'}
            onPress={onPressCancel}
            buttonStyle={styles.cancel_button}
          />
        )}
        <Button
          text={isMovingMarker ? 'Done' : 'Move marker'}
          // iconRight={'gray_square'}
          // buttonShapeType={'rounded_corners'}
          onPress={isMovingMarker ? onPressDone : onPressMoveMarker}
          buttonStyle={styles.move_marker_button}
        />
      </View>

      <Button
        text={'Next'}
        iconRight={'chevron_right'}
        isDisabled={isMovingMarker}
        // buttonShapeType={'rounded_corners'}
        onPress={onPressNext}
        buttonStyle={styles.next_button}
      />

      {showBackToMostRecentCoordinatesButton && (
        <IconButton
          icon={'gray_square'}
          onPress={onPressBackToMostRecentCoordinates}
          buttonStyle={styles.back_to_most_recent_coordinates_button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  coordinates_info_wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'green',
  },

  map: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    // borderColor: 'red',
    // borderWidth: 1,
  },

  top_buttons_wrapper: {
    position: 'absolute',
    top: 40,
    flexDirection: 'row',
    // ...defaultStyles.shadow_dark,
  },
  cancel_button: {
    marginRight: 16,
    ...defaultStyles.shadow_dark,
    // borderColor: 'purple',
    // borderWidth: 5,
  },
  move_marker_button: {
    ...defaultStyles.shadow_dark,
    // borderColor: 'green',
    // borderWidth: 5,
  },

  back_to_most_recent_coordinates_button: {
    position: 'absolute',
    top: 80,
    right: 8,
  },

  blue_map_marker_image: {
    height: 54,
    width: 36,
    bottom: 27,
    ...defaultStyles.shadow_dark,
    opacity: 0.5,
    // borderColor: 'black',
    // borderWidth: 1,
  },

  next_button: {
    position: 'absolute',
    bottom: BOTTOM_INSET + 30, // ! temp value
    // borderColor: 'red',
    // borderWidth: 1,
    ...defaultStyles.shadow_dark,
  },
});

export default CoordinatesInfo;
