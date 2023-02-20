import React, { useEffect, useRef, useState } from 'react';
import { Alert, AppState, Image, StyleSheet, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import MapView, { Marker } from 'react-native-maps';
import { Button, IconButton } from '@atoms';
import { Coordinates } from '@types';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';
import { getPermissions, getUserCoordinates, roundDecimalNumber } from '@utils';
import BlueMapMarkerImage from '@images/map_marker.png';

// // todo: the pointy part in Blue Marker seems to be significantly below the red pin (after one onRegionChangeComplete)
// // ㄴ seems to not be a problem for real device (iPhone 7), perhaps only on simulator?
// todo: REFACTOR!!! - 2/19/2023
// todo: try moving floating buttons and marker image inside MapView component -> toggling button's visibility state didn't work when inside MapView
// todo: fix timer/interval-related warning that's showing occasionally (Warning: Can't perform a React state update on an unmounted component.)
// ㄴ not sure if CoordinatesInfoContent or PlaceInfo (most likely PlaceInfo)
// todo (after MVP): after I implement watchPosition, initialPlaceCoordinates can be renamed to initialCoordinates.
// ㄴ then I can use initialCoordinates={place.coordinates || userCoordinates} in PublicRestroomForm, PlaceForm, and ReviewFormModal
// todo (after MVP): MoveMarker -> onPressDone doesn't update state when pressed while map is still moving/sliding (not a big deal for now)

const ANIMATION_SHORT_DURATION = 100;
const ANIMATION_STANDARD_DURATION = 1000;

type CoordinatesInfoContentProps = {
  initialPlaceCoordinates: Coordinates | null; // ! rename to initialPlaceCoordinates
  setPlace: any;
  goToNextStep: () => void;
};

const CoordinatesInfoContent = ({ initialPlaceCoordinates, setPlace, goToNextStep }: CoordinatesInfoContentProps) => {
  const [focusedCoordinates, setFocusedCoordinates] = useState<Coordinates | null>(initialPlaceCoordinates);
  const [userCoordinates, setUserCoordinates] = useState<Coordinates | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [isMovingMarker, setIsMovingMarker] = useState(false); // ! rename to isEditMode?
  const [showBackToDroppedMarkerButton, setShowBackToDroppedMarkerButton] = useState(false);

  console.log(
    '📌 CoordinatesInfoContent',
    'isMovingMarker',
    isMovingMarker,
    'INIT_COORDS',
    JSON.stringify(initialPlaceCoordinates, null, 2),
    'FOCUSED_COORDS:',
    JSON.stringify(focusedCoordinates, null, 2),
    'USER_COORDS',
    JSON.stringify(userCoordinates, null, 2),
    'isMapReady',
    isMapReady,
  );

  const mapRef = useRef(null);
  const initialUserCoordinatesRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);

  const onMapReady = () => {
    // setTimeout(() => {
    //   setIsMapReady(true);
    // }, 5000);
    setIsMapReady(true);
    console.log(
      '🧭🧭🧭 onMapReady:',
      'INIT_COORDS',
      JSON.stringify(initialPlaceCoordinates, null, 2),
      'FOCUSED_COORDS:',
      JSON.stringify(focusedCoordinates, null, 2),
      'USER_COORDS',
      JSON.stringify(userCoordinates, null, 2),
    );
  };

  // * USER COORDINATES
  useEffect(() => {
    onLoadScreen();
  }, []);

  // * animating to user's coordinates
  useEffect(() => {
    // console.log('00000000');
    if (userCoordinates) {
      // * if initialPlaceCoordinates exists
      if (initialPlaceCoordinates) {
        // * skip animation the very first time (since we want the map to focus on the initialPlaceCoordinates)
        if (!initialUserCoordinatesRef.current) {
          // console.log('111111111', '!initialUserCoordinatesRef.current:', !initialUserCoordinatesRef.current);
          initialUserCoordinatesRef.current = true;
          return;
        }
        // console.log('22222222');
      }
      // * if initialPlaceCoordinates is null
      else {
        if (!initialUserCoordinatesRef.current) {
          // console.log('33333333', '!initialUserCoordinatesRef.current:', !initialUserCoordinatesRef.current);
          initialUserCoordinatesRef.current = true;
          animateToUserCoordinates(ANIMATION_SHORT_DURATION);
          return;
        }
        // console.log('444444444');
      }
      // console.log('555555555');
      animateToUserCoordinates(ANIMATION_STANDARD_DURATION);
    }
  }, [userCoordinates]);

  // * AppState change event listener on mount
  useEffect(() => {
    console.log('📌 CoordinatesInfoContent AppState-related useEffect MOUNT');
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        console.log('🚩📌🚩 App has come to the foreground! 🚩📌🚩');
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      console.log('📌 CoordinatesInfoContent AppState useEffect UNMOUNT');
      subscription.remove();
    };
  }, []);

  // * get user coordinates and update userCoordinates state
  const updateUserCoordinates = async () => {
    const result = await getUserCoordinates();
    console.log('getUserCoordinates result:', result);
    if (typeof result !== 'string') {
      setUserCoordinates(result);
      if (!initialPlaceCoordinates) {
        console.log('updateUserCoordinates updateFocusedCoordinates YAY');
        setFocusedCoordinates(result);
      }
    } else {
      // todo: add error handling logic
    }
  };

  // * on mount, ask for location permission, then either call updateUserCoordinates or setUserCoordinates to null (might be unnecessary)
  const onLoadScreen = async () => {
    console.log('📌🔥 CoordinatesInfoContent onLoadScreen:');
    const hasPermission = await getPermissions('location');
    console.log('hasPermission:', hasPermission);
    if (hasPermission) {
      updateUserCoordinates();
    } else {
      setUserCoordinates(null); // ! might be unnecessary
    }
  };

  const onReturnFromBackground = async () => {
    try {
      console.log('📌💦 CoordinatesInfoContent onReturnFromBackground LINE_1:');
      const hasPermission = await getPermissions('location');
      console.log('📌💦 CoordinatesInfoContent onReturnFromBackground: hasPermission', hasPermission);
      // setIsAnimatingToAdminCoordinates(false); // * setIsAnimatingToAdminCoordinates might have to be called before setAdminCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        console.log('⭐️⭐️⭐️ onReturnFromBackground result:', JSON.stringify(result, null, 2));
        if (typeof result !== 'string') {
          console.log('🔥🔥🔥 onReturnFromBackground update states:');
          setUserCoordinates({ latitude: result.latitude, longitude: result.longitude });
          // setErrorMessage('');
        } else {
          console.log('🔥🔥🔥❌❌❌ onReturnFromBackground error:', result);
          // setErrorMessage(result);
        }
      } else {
        setUserCoordinates(null);
      }
    } catch (error) {
      console.log('📌 CoordinatesInfoContent onReturnFromBackground error:', error);
    }
  };

  const animateToUserCoordinates = (duration: number) => {
    console.log('📌💨💘 CoordinatesInfoContent animateToUserCoordinates:', JSON.stringify(userCoordinates, null, 2));
    mapRef.current?.animateToRegion(
      {
        ...userCoordinates,
        latitudeDelta: 0.0051902,
        longitudeDelta: 0.0058368,
      },
      duration,
    ); // ! temp // latitudeDelta: 0.011902, longitudeDelta: 0.08368
  };
  const alertUserToGrantPermission = () => {
    console.log('🗺📣 MapContent alertUserToGrantPermission:');
    Alert.alert(
      'Go to settings and turn on location services (temp text)',
      'Please open settings to enable location services (temp text)',
      [
        { text: 'Go to Settings', onPress: openSettings },
        { text: 'No thanks', onPress: () => console.log('No Thanks Pressed'), style: 'cancel' },
      ],
    );
  };

  const onPressLocationButton = () => {
    console.log('🗺🧭 onPressLocationButton old userCoords: ', JSON.stringify(userCoordinates, null, 2));
    if (userCoordinates) {
      updateUserCoordinates();
    } else {
      alertUserToGrantPermission();
    }
  };

  // * MOVE MARKER LOGIC
  const toggleMovingMarkerState = () => {
    setIsMovingMarker((prevState) => !prevState);
  };
  const onPressMoveMarker = () => {
    toggleMovingMarkerState(); // * set isMovingMarker state to true
  };
  const onPressCancel = () => {
    toggleMovingMarkerState(); // * set isMovingMarker state back to false
  };
  const onPressDone = () => {
    const isDifferentCoordinates =
      focusedCoordinates?.latitude !== initialPlaceCoordinates?.latitude ||
      focusedCoordinates?.longitude !== initialPlaceCoordinates?.longitude;
    console.log('🥶 onPressDone isDifferentCoordinates:', isDifferentCoordinates);
    // * if user has moved the map after toggling isMovingMarker state, update place.coordinates
    if (isDifferentCoordinates) {
      setPlace((prevInfo) => ({ ...prevInfo, coordinates: focusedCoordinates })); // * update ReviewFormModal coordinates state
    }
    toggleMovingMarkerState(); // * set isMovingMarker state back to false
    setShowBackToDroppedMarkerButton(false); // * hide back button
  };

  // * FOCUSEDCOORDINATES
  // todo
  const onRegionChangeComplete = (region: any) => {
    // console.log('onRegionChangeComplete region:', JSON.stringify(region, null, 2));
    // const { latitude, longitude } = region;
    const latitude = roundDecimalNumber(region.latitude);
    const longitude = roundDecimalNumber(region.longitude);
    /* update focusedCoordinates state
      - initially wanted to update state only when isMovingMarker is true,
        but if the user presses on 'move marker' and 'done' without moving the map at all, there is a bug */
    setFocusedCoordinates({ latitude, longitude });

    // * show 'back to dropped marker' button (top right)
    const hasMovedCoordinates =
      latitude !== initialPlaceCoordinates?.latitude || longitude !== initialPlaceCoordinates?.longitude;
    console.log('🥶 onRegionChangeComplete hasMovedCoordinates:', hasMovedCoordinates);

    if (hasMovedCoordinates) {
      setShowBackToDroppedMarkerButton(true);
    }
  };

  // * BACK TO DROPPED MARKER BUTTON
  const onPressBackToDroppedMarker = () => {
    // mapRef.current.animateToRegion({ ...initialPlaceCoordinates, latitudeDelta: 0.01, longitudeDelta: 0.01 }, ANIMATION_STANDARD_DURATION); // * animate to coordinates saved in ReviewFormModal -> place -> coordinates
    mapRef.current.animateToRegion(
      { ...initialPlaceCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 },
      ANIMATION_STANDARD_DURATION,
    ); // * animate to coordinates saved in ReviewFormModal -> place -> coordinates
    setShowBackToDroppedMarkerButton(false); // * hide back button
  };

  const onPressNext = () => {
    console.log(
      'onPressNext:',
      'INIT_COORDS',
      JSON.stringify(initialPlaceCoordinates, null, 2),
      'FOCUSED_COORDS:',
      JSON.stringify(focusedCoordinates, null, 2),
      'USER_COORDS',
      JSON.stringify(userCoordinates, null, 2),
    );
    if (initialPlaceCoordinates) {
      goToNextStep();
    } else {
      // * update state, then goToNextStep
      setPlace((prevInfo) => ({ ...prevInfo, coordinates: focusedCoordinates })); // * update ReviewFormModal coordinates state
      goToNextStep();
    }
  };

  return (
    <View style={styles.coordinates_info_wrapper}>
      <MapView
        ref={mapRef}
        // * initialRegion should always be the place coordinates. should choose latitudeDelta/longitudeDelta that is zoomed in
        // initialRegion={{ ...initialPlaceCoordinates, latitudeDelta: 0.01, longitudeDelta: 0.01 }} // ! TEMP delta values
        // initialRegion={{ ...initialPlaceCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 }} // ! TEMP delta values
        initialRegion={
          initialPlaceCoordinates
            ? {
                ...initialPlaceCoordinates,
                latitudeDelta: 0.0051902,
                longitudeDelta: 0.0058368,
              }
            : undefined
        } // ! TEMP delta values
        // region={}
        loadingEnabled
        showsUserLocation
        // showsPointsOfInterest={false}
        // onMapReady={() => getUserLocation()}
        onMapReady={() => onMapReady()}
        // onMapLoaded={() => console.log('🥲🥲🥲 onMapLoaded')}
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
        {initialPlaceCoordinates && (
          <Marker
            coordinate={initialPlaceCoordinates}
            // style={{ borderColor: 'blue', borderWidth: 5 }}
          />
        )}
        {userCoordinates && (
          <Marker // * TEMP MARKER
            coordinate={userCoordinates}
            pinColor={colors.BLUE}
          />
        )}
      </MapView>

      {isMapReady && (
        <>
          {initialPlaceCoordinates && (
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
          )}

          <IconButton
            icon={userCoordinates ? 'location' : 'location_disabled'}
            onPress={onPressLocationButton}
            iconStyle={{ tintColor: userCoordinates ? colors.DARK_GRAY : colors.DANGER }}
            buttonStyle={styles.user_location_button}
          />
          {initialPlaceCoordinates && showBackToDroppedMarkerButton && (
            <IconButton
              icon={'marker'}
              onPress={onPressBackToDroppedMarker}
              buttonStyle={styles.back_to_dropped_marker_button}
            />
          )}

          {(!initialPlaceCoordinates || isMovingMarker) && (
            <View pointerEvents={'none'}>
              <Image source={BlueMapMarkerImage} style={styles.blue_map_marker_image} />
            </View>
          )}

          <Button
            text={'Next'}
            iconRight={'chevron_right'}
            isDisabled={(!initialPlaceCoordinates && !focusedCoordinates) || isMovingMarker}
            // buttonShapeType={'rounded_corners'}
            onPress={onPressNext}
            buttonStyle={styles.next_button}
          />
        </>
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

  user_location_button: {
    position: 'absolute',
    top: 80,
    right: 8,
    // right:
    // borderColor: 'red',
    // borderWidth: 5,
    backgroundColor: colors.WHITE,
    ...defaultStyles.shadow_dark,
  },
  back_to_dropped_marker_button: {
    position: 'absolute',
    top: 150,
    right: 8,
    ...defaultStyles.shadow_dark,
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

export default CoordinatesInfoContent;
