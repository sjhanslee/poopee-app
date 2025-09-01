import React, { useEffect, useRef, useState } from 'react';
import { Alert, AppState, Image, StyleSheet, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import MapView, { Marker } from 'react-native-maps';
import { Button, IconButton } from '@atoms';
import { Coordinates } from '@types';
import { BOTTOM_INSET, colors, isNewIos } from '@constants';
import { useToggle, useTranslation } from '@hooks';
import { getPermissions, getUserCoordinates, roundDecimalNumber } from '@utils';
import BlueMapMarkerImage from '@images/map_marker_blue.png';

// // todo: the pointy part in Blue Marker seems to be significantly below the red pin (after one onRegionChangeComplete)
// // ㄴ seems to not be a problem for real device (iPhone 7), perhaps only on simulator?
// todo: REFACTOR!!! - 2/19/2023
// todo: refactor "typeof result !== 'string'"
// todo: try moving floating buttons and marker image inside MapView component -> toggling button's visibility state didn't work when inside MapView
// todo: fix timer/interval-related warning that's showing occasionally (Warning: Can't perform a React state update on an unmounted component.)
// ㄴ not sure if CoordinatesInfoContent or PlaceInfo (most likely PlaceInfo)
// todo (after MVP): after I implement watchPosition, initialPlaceCoordinates can be renamed to initialCoordinates.
// ㄴ then I can use initialCoordinates={place.coordinates || userCoordinates} in FormModal and ReviewFormModal
// todo (after MVP): MoveMarker -> onPressDone doesn't update state when pressed while map is still moving/sliding (not a big deal for now)

const ANIMATION_SHORT_DURATION = 100;
const ANIMATION_STANDARD_DURATION = 1000;

interface CoordinatesInfoContentProps {
  initialPlaceCoordinates: Coordinates | null; // ! rename to initialPlaceCoordinates
  onUpdatePlaceCoordinates: (coordinates: Coordinates) => void;
  onNext: () => void;
}

const CoordinatesInfoContent = ({
  initialPlaceCoordinates,
  onUpdatePlaceCoordinates,
  onNext,
}: CoordinatesInfoContentProps) => {
  const [isMovingMarker, toggleMovingMarkerState] = useToggle(); // ! rename to isEditMode?
  const { t } = useTranslation();

  const [focusedCoordinates, setFocusedCoordinates] = useState<Coordinates | null>(initialPlaceCoordinates);
  const [userCoordinates, setUserCoordinates] = useState<Coordinates | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [showBackToDroppedMarkerButton, setShowBackToDroppedMarkerButton] = useState(false);

  const mapRef = useRef(null);
  const initialUserCoordinatesRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);

  const onMapReady = () => {
    setIsMapReady(true);
  };

  // * USER COORDINATES
  useEffect(() => {
    onLoadScreen();
  }, []);

  // * animating to user's coordinates
  useEffect(() => {
    if (userCoordinates) {
      if (initialPlaceCoordinates) {
        // * if initialPlaceCoordinates exists
        if (!initialUserCoordinatesRef.current) {
          // * skip animation the very first time (since we want the map to focus on the initialPlaceCoordinates)
          initialUserCoordinatesRef.current = true;
          return;
        }
      } else {
        // * if initialPlaceCoordinates is null
        if (!initialUserCoordinatesRef.current) {
          initialUserCoordinatesRef.current = true;
          animateToUserCoordinates(ANIMATION_SHORT_DURATION);
          return;
        }
      }
      animateToUserCoordinates(ANIMATION_STANDARD_DURATION);
    }
  }, [userCoordinates]);

  // * AppState change event listener on mount
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      subscription.remove();
    };
  }, []);

  // * get user coordinates and update userCoordinates state
  const updateUserCoordinates = async () => {
    const result = await getUserCoordinates();
    if (typeof result !== 'string') {
      setUserCoordinates(result);
      if (!initialPlaceCoordinates) {
        setFocusedCoordinates(result);
      }
    } else {
      // todo: add error handling logic
    }
  };

  // * on mount, ask for location permission, then either call updateUserCoordinates or setUserCoordinates to null (might be unnecessary)
  const onLoadScreen = async () => {
    const hasPermission = await getPermissions('location');
    if (hasPermission) {
      updateUserCoordinates();
    } else {
      setUserCoordinates(null); // ! might be unnecessary
    }
  };

  const onReturnFromBackground = async () => {
    try {
      const hasPermission = await getPermissions('location');
      // setIsAnimatingToAdminCoordinates(false); // * setIsAnimatingToAdminCoordinates might have to be called before setAdminCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        if (typeof result !== 'string') {
          setUserCoordinates({ latitude: result.latitude, longitude: result.longitude });
        } else {
        }
      } else {
        setUserCoordinates(null);
      }
    } catch (error) {
    }
  };

  const animateToUserCoordinates = (duration: number) => {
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
      updateUserCoordinates();
    } else {
      alertUserToGrantPermission();
    }
  };

  // * MOVE MARKER LOGIC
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
    // * if user has moved the map after toggling isMovingMarker state, update place.coordinates
    if (focusedCoordinates && isDifferentCoordinates) {
      onUpdatePlaceCoordinates(focusedCoordinates); // * update ReviewFormModal coordinates state
    }
    toggleMovingMarkerState(); // * set isMovingMarker state back to false
    setShowBackToDroppedMarkerButton(false); // * hide back button
  };

  // * FOCUSEDCOORDINATES
  // todo
  const onRegionChangeComplete = (region: any) => {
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

    if (hasMovedCoordinates) {
      setShowBackToDroppedMarkerButton(true);
    }
  };

  // * BACK TO DROPPED MARKER BUTTON
  const onPressBackToDroppedMarker = () => {
    mapRef.current.animateToRegion(
      { ...initialPlaceCoordinates, latitudeDelta: 0.0051902, longitudeDelta: 0.0058368 },
      ANIMATION_STANDARD_DURATION,
    ); // * animate to coordinates saved in ReviewFormModal -> place -> coordinates
    setShowBackToDroppedMarkerButton(false); // * hide back button
  };

  const onPressNext = () => {
    // * if place.coordinates has not been set yet & focused coordinates is not null
    if (!initialPlaceCoordinates && focusedCoordinates) {
      onUpdatePlaceCoordinates(focusedCoordinates); // * update ReviewFormModal coordinates state
    }
    onNext(); // * go to next step
  };

  return (
    <View style={styles.coordinates_info_wrapper}>
      <MapView
        ref={mapRef}
        initialRegion={
          initialPlaceCoordinates
            ? {
                ...initialPlaceCoordinates,
                latitudeDelta: 0.0051902,
                longitudeDelta: 0.0058368,
              }
            : undefined
        }
        loadingEnabled
        showsUserLocation
        onMapReady={() => onMapReady()}
        onRegionChangeComplete={onRegionChangeComplete}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 16 }}
        style={styles.map}
      >
        {initialPlaceCoordinates && (
          <Marker
            coordinate={initialPlaceCoordinates}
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
                  text={t('common.cancel')}
                  theme={'light_gray'}
                  isFloating
                  onPress={onPressCancel}
                  buttonStyle={styles.cancel_button}
                />
              )}
              <Button
                text={isMovingMarker ? t('common.done') : t('coordinates_info_content.move_marker')}
                isFloating
                onPress={isMovingMarker ? onPressDone : onPressMoveMarker}
                buttonStyle={styles.move_marker_button}
              />
            </View>
          )}

          <IconButton
            icon={userCoordinates ? 'location' : 'location_disabled'}
            theme={'white'}
            isFloating
            onPress={onPressLocationButton}
            iconStyle={{ tintColor: userCoordinates ? colors.DARK_GRAY : colors.DANGER }}
            pressableStyle={styles.user_location_button}
          />
          {initialPlaceCoordinates && showBackToDroppedMarkerButton && (
            <IconButton
              icon={'marker'}
              isFloating
              onPress={onPressBackToDroppedMarker}
              pressableStyle={styles.back_to_dropped_marker_button}
            />
          )}

          {(!initialPlaceCoordinates || isMovingMarker) && (
            <View pointerEvents={'none'}>
              <Image
                source={BlueMapMarkerImage}
                style={[
                  styles.map_marker_image,
                  {
                    bottom: isNewIos ? 50 : 33, // * 50 is more accurate for iPhone 12 Pro (real device)
                  },
                ]}
              />
            </View>
          )}

          <Button
            text={t('common.next')}
            iconRight={'chevron_right'}
            isFloating
            isDisabled={(!initialPlaceCoordinates && !focusedCoordinates) || isMovingMarker}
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
  },

  map: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },

  top_buttons_wrapper: {
    position: 'absolute',
    top: 24, // 40
    flexDirection: 'row',
  },
  cancel_button: {
    marginRight: 16,
  },
  move_marker_button: {
  },

  user_location_button: {
    position: 'absolute',
    top: 80,
    right: 8,
  },
  back_to_dropped_marker_button: {
    position: 'absolute',
    top: 150,
    right: 8,
  },

  map_marker_image: {
    opacity: 0.7,
  },

  next_button: {
    position: 'absolute',
    bottom: BOTTOM_INSET + 12, // or BOTTOM_INSET, BOTTOM_INSET + 30
  },
});

export default CoordinatesInfoContent;
