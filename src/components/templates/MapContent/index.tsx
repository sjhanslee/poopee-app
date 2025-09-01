import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, StyleSheet, View } from 'react-native';
import { openSettings } from 'react-native-permissions';
import MapView, { MapPressEvent, Marker, MarkerPressEvent } from 'react-native-maps';
import { IconButton } from '@atoms';
import { MapCard } from '@molecules';
import { Coordinates, CurrentTime } from '@types';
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
  selectedPlaceId: string | null;
  updateSelectedPlaceId: (id: string | null) => void;
}

const MapContent = ({
  places,
  userCoordinates,
  isAnimatingToUserCoordinates,
  isVisible,
  isAdmin,
  currentTime,
  latitudeDelta = 0, // AdminScreen won't have latitudeDelta
  getUserCoordinates,
  onPressPlaceCard,
  onRegionChangeComplete,
  selectedPlaceId,
  updateSelectedPlaceId,
}: // ! delete
// longitudeDelta,
MapContentProps) => {
  const { t } = useTranslation();

  const [mapHeight, setMapHeight] = useState<number>(0);

  const mapRef = useRef(null);
  const markerScales = useRef([]).current;

  useEffect(() => {
    if (places.length > 0) {
      const scales = places.map(() => new Animated.Value(1));
      markerScales.splice(0, markerScales.length, ...scales);
    }
  }, [places, markerScales]);

  // * for resetting the marker sizes after one of the top filter buttons (open, free, accessible) is pressed
  useEffect(() => {
    if (!selectedPlaceId) {
      const scales = places.map(() => new Animated.Value(1));
      markerScales.splice(0, markerScales.length, ...scales);
    }
  }, [places, markerScales, selectedPlaceId]);

  const isPlaceSelected = selectedPlaceId !== null;
  const selectedPlaceIndex = places.findIndex((place) => place._id === selectedPlaceId);
  const selectedPlace = places[selectedPlaceIndex];

  // * animate to current location
  useEffect(() => {
    if (userCoordinates && isAnimatingToUserCoordinates) {
      animateToCurrentLocation();
    }
  }, [userCoordinates, isAnimatingToUserCoordinates]);

  const animateMarker = (index: number) => {
    Animated.spring(markerScales[index], {
      toValue: 2, // 1.5
      useNativeDriver: true,
    }).start();
  };

  // Reset the marker's scale when it's deselected
  const resetMarker = (index: number) => {
    Animated.spring(markerScales[index], {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const onLayoutMap = (event: any) => {
    const { height } = event.nativeEvent.layout;
    setMapHeight(height);
  };

  const onPressMarker = async (event: MarkerPressEvent, placeId: string) => {
    // * Do nothing if the same marker is pressed again
    if (selectedPlaceId === placeId) {
      return;
    }
    // * Deselect the previously selected marker
    if (selectedPlaceId !== null) {
      resetMarker(selectedPlaceIndex);
    }
    // * Select the new marker
    updateSelectedPlaceId(placeId);
    const index = places.findIndex((place) => place._id === placeId);
    animateMarker(index);
    // * ChatGPT helped me - 4/18/2023
    const { latitude, longitude }: Coordinates = event.nativeEvent.coordinate;
    const { x, y } = await mapRef.current?.pointForCoordinate({ latitude, longitude });

    // Calculate new latitude and longitude for the center of the map - 3/5/2024
    const newLatitude = latitude - latitudeDelta / (isLongScreen ? 5 : 4);

    // * if marker is located behind ListCard component (i.e. bottom part of screen), animate to marker coordinates
    if (y > mapHeight / 2) {
      mapRef.current?.animateToRegion(
        { latitude: newLatitude, longitude },
        500,
      );
    }
  };

  // map height = DEVICE_HEIGHT - (StatusBar + Header + TabBar + BOTTOM_INSET)
  const onPressMap = (event: MapPressEvent) => {
    // * if there is no selected place id OR if selecting another place while there is a selected place id, return
    if (!selectedPlaceId || event.nativeEvent.action === 'marker-press') {
      return;
    }
    // * deselect selectedPlaceId
    updateSelectedPlaceId(null);
    resetMarker(selectedPlaceIndex);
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
      getUserCoordinates(); // get user's coordinates (and setSearchRegion for SearchScreen only)
    } else {
      alertUserToGrantPermission();
    }
  };

  const animateToCurrentLocation = useCallback(() => {
    mapRef.current?.animateToRegion(
      { ...userCoordinates, latitudeDelta: isAdmin ? 0.1 : 0.0051902, longitudeDelta: isAdmin ? 0.1 : 0.0058368 },
      1000,
    );
  }, [userCoordinates, isAdmin]);

  return (
    <View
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
        loadingEnabled
        showsUserLocation
        showsMyLocationButton={false}
        onLayout={onLayoutMap}
        onPress={(event) => onPressMap(event)}
        onRegionChangeComplete={onRegionChangeComplete}
        loadingIndicatorColor={colors.PRIMARY}
        loadingBackgroundColor={colors.BLUE}
        compassOffset={{ x: -8, y: 130 }} // { x: -8, y: 50 } // y: 100
        style={styles.map}
      >
        {places.map((place, index) => {
          const {
            _id,
            coordinates,
            reviewState, // ! AdminScreen
            publishState, // ! AdminScreen
            openingHours,
          } = place;

          const isApprovedPlace: boolean = reviewState === 'approved' && publishState === 'published';
          const isApprovedPlaceWithSuggestedEdits: boolean = reviewState === 'pending' && publishState === 'published';
          const isPendingPlace: boolean = reviewState === 'pending' && publishState === 'pending';

          const markerScale = markerScales.length > 0 ? markerScales[index] : new Animated.Value(1);
          const openStatus = getOpenStatus(openingHours);

          return (
            <Marker // ! I wanna use this one
              key={_id}
              coordinate={coordinates}
              onPress={(event) => onPressMarker(event, _id)}
              hitSlop={{ top: 100, bottom: 100, left: 100, right: 100 }} // ! doesn't work - 6/18/2023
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
                    borderColor: !isAdmin ? colors.SECONDARY : colors.WHITE,
                    ...defaultStyles.shadow_light,
                    transform: [{ scale: markerScale || 1 }],
                    opacity:
                      openStatus === 'opens_soon' || openStatus === 'open' || openStatus === 'closes_soon' ? 1 : 0.4,
                  },
                ]}
              />
            </Marker>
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
        <MapCard
          place={selectedPlace}
          userCoordinates={userCoordinates}
          isAdmin={isAdmin}
          time={currentTime}
          onPress={() => onPressPlaceCard(selectedPlace)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  map_content_wrapper: {
  },
  map: {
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
  circular_marker: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderRadius: 8,
  },
});

export default memo(MapContent);