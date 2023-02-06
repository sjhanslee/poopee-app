import React, { useEffect, useRef, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import MapView from 'react-native-maps';
import { Button, Icon, IconButton, Text } from '@atoms';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';
import MapMarkerImage from '@images/map_marker.png';

// todo: work on component

const MILLION = 1000000;

const initialRegion = {
  latitude: 40.73616, // New York
  longitude: -73.991504,
  // latitude: 37.55117, // Seoul
  // longitude: 126.988228,
  latitudeDelta: 0.09129671554403274,
  longitudeDelta: 0.066,

  // latitude: 40.735805, // New York
  // longitude: -73.990362,
  // latitude: 40.764338, // New York ,
  // longitude: -73.973037,
  // latitude: 37.510055, // Seoul
  // longitude: 127.002231,
  // latitudeDelta: 0.0007468040121452191,
  // longitudeDelta: 0.000523027303586332,
};

type Region = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

type CoordinatesInfoProps = {
  coordinates: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
  setPlace: any;
  goToNextStep: () => void;
};

const CoordinatesInfo = ({ coordinates, setPlace, goToNextStep }: CoordinatesInfoProps) => {
  const [region, setRegion] = useState<Region>({});
  const [isLocationEnabled, setIsLocationEnabled] = useState(false);
  const [showBackToMostRecentCoordinatesButton, setShowBackToMostRecentCoordinatesButton] = useState(false);

  const mapRef = useRef(null);

  // console.log('📍 CoordinatesInfo region:', JSON.stringify(region, null, 2));

  // * componentDidMount
  useEffect(() => {
    const { latitude, longitude, latitudeDelta, longitudeDelta } = coordinates;
    // console.log('useEffect latitude:', latitude);
    // console.log('useEffect longitude:', longitude);
    // console.log('useEffect latitude === 0.0:', latitude === 0.0);
    // console.log('useEffect longitude === 0.0:', longitude === 0.0);
    const hasSetCoordinates = !(latitude === 0.0 && longitude === 0.0);
    // console.log('useEffect hasSetCoordinates:', hasSetCoordinates);
    // * set previously added coordinates as initial region
    if (hasSetCoordinates) {
      // console.log('set PREVIOUSLY SET coords ❌❌❌');
      setRegion({
        latitude, // New York
        longitude,
        latitudeDelta,
        longitudeDelta,
      });
    }
    // * set default coords depending on user's country (or city?)
    else {
      // console.log('set DEFAULT coords 🗺🗺🗺');
      setRegion(initialRegion);
    }
  }, []);

  useEffect(() => {
    // return () => clearTimeout(dropMarkerTimeout);
  }, []);

  const getUserLocation = () => {
    // console.log('🧭 getUserLocation:');
  };

  const getInitialRegion = () => {
    const { latitude, longitude } = coordinates;
    // console.log('getInitialRegion latitude:', latitude);
    // console.log('getInitialRegion longitude:', longitude);
    // console.log('getInitialRegion latitude === 0.0:', latitude === 0.0);
    // console.log('getInitialRegion longitude === 0.0:', longitude === 0.0);
    const hasSetCoordinates = !(latitude === 0.0 && longitude === 0.0);
    // console.log('getInitialRegion hasSetCoordinates:', hasSetCoordinates);
    const result = hasSetCoordinates ? coordinates : initialRegion;
    // console.log('getInitialRegion result:', hasSetCoordinates, JSON.stringify(result, null, 2));
    return result;
  };

  const onRegionChangeComplete = (region: any) => {
    // console.log('onRegionChangeComplete region:', JSON.stringify(region, null, 2));
    const { latitude, longitude, latitudeDelta, longitudeDelta } = region;
    const roundedLatitude = Math.round(latitude * MILLION) / MILLION;
    const roundedLongitude = Math.round(longitude * MILLION) / MILLION;
    const roundedLatitudeDelta = Math.round(latitudeDelta * MILLION) / MILLION;
    const roundedLongitudeDelta = Math.round(longitudeDelta * MILLION) / MILLION;
    setRegion({
      latitude: roundedLatitude,
      longitude: roundedLongitude,
      latitudeDelta: roundedLatitudeDelta,
      longitudeDelta: roundedLongitudeDelta,
    });
    if (!(coordinates.latitude === 0.0 && coordinates.longitude === 0.0) && coordinates.latitude !== roundedLatitude) {
      setShowBackToMostRecentCoordinatesButton(true);
    }
  };

  const onPressNext = () => {
    // * update FormModal coordinates state
    setPlace((prevInfo) => ({ ...prevInfo, coordinates: region }));
    // * go to next step
    goToNextStep();
  };

  const onPressBackToMostRecentCoordinates = () => {
    // * animate to coordinates saved in FormModal -> place -> coordinates
    mapRef.current.animateToRegion(coordinates, 1000);
    // * hide back button
    setShowBackToMostRecentCoordinatesButton(false);
  };

  return (
    <View style={styles.coordinates_info_wrapper}>
      <MapView
        ref={mapRef}
        // provider="google"
        initialRegion={getInitialRegion()}
        // region={}
        loadingEnabled
        showsUserLocation
        // showsPointsOfInterest={false}
        onMapReady={() => getUserLocation()}
        // onTouchStart={() => console.log('START')}
        // onPanDrag={() => console.log('DRAG')}
        // onTouchMove={() => console.log('MOVE')}
        onRegionChangeComplete={(region) => onRegionChangeComplete(region)}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 16 }}
        style={styles.map}
        // customMapStyle={mapStyles2}
      ></MapView>

      <View pointerEvents={'none'}>
        <Image
          source={MapMarkerImage}
          style={{ height: 54, width: 36, bottom: 27, ...defaultStyles.shadow_dark, opacity: 0.5 }}
        />
      </View>

      <Button
        text={'Next'}
        iconRight={'chevron_right'}
        // buttonShapeType={'rounded_corners'}
        onPress={onPressNext}
        buttonStyle={[styles.next_button, { bottom: BOTTOM_INSET + 30 }]}
      />

      {showBackToMostRecentCoordinatesButton && (
        <IconButton
          icon={'chevron_left'}
          onPress={onPressBackToMostRecentCoordinates}
          buttonStyle={{ position: 'absolute', top: 80, right: 8 }}
        />
      )}
      {/* </View> */}
    </View>
    //     <View style={styles.container}>
    //   <MapView
    //     // customMapStyle={mapStyles2}
    //     // onMapReady={() => getUserLocation()}
    //     compassOffset={{ x: -7, y: 55 }}
    //     initialRegion={{
    //       latitude: region.latitude,
    //       longitude: region.longitude,
    //       latitudeDelta: isLocationEnabled ? 0.0059 : 0.0922,
    //       longitudeDelta: isLocationEnabled ? 0.004 : 0.0421,
    //     }}
    //     loadingEnabled
    //     loadingIndicatorColor={colors.secondary}
    //     loadingBackgroundColor={colors.primary}
    //     onRegionChangeComplete={region => onRegionChangeComplete(region)}
    //     // provider="google"
    //     ref={mapRef}
    //     showsUserLocation
    //     // showsPointsOfInterest
    //     style={styles.map}
    //   ></MapView>
    //   <View pointerEvents={"none"}>
    //     <MaterialCommunityIcons
    //       color={colors.blue}
    //       name="map-marker"
    //       size={70}
    //       style={styles.marker}
    //     />
    //   </View>
    //   {/* CURRENT LOCATION BUTTON */}
    //   {isLocationEnabled && (
    //     <IconButton //current location
    //       backgroundColor={colors.white}
    //       family="FontAwesome"
    //       name="location-arrow"
    //       onPress={() => getUserLocation(mapRef)}
    //       right={10}
    //       size={40}
    //       style={styles.icon}
    //       top={110}
    //     />
    //   )}
    //   {/* <View style={styles.dropPinButton}> */}
    //   <Button
    //     onPress={() => navigation.navigate(routes.ADD_RESTROOM2, markerCoordinates)}
    //     style={[styles.dropPinButton, { bottom: bottom + 30 }]}
    //     title="Next"
    //   />
    //   {/* </View> */}
    // </View>
  );
};

const styles = StyleSheet.create({
  coordinates_info_wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'green',
  },

  // container: {
  //   alignItems: 'center',
  //   borderRadius: 15,
  //   flex: 1,
  //   justifyContent: 'center',
  // },
  map: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    // borderColor: 'red',
    // borderWidth: 5,
  },
  next_button: {
    position: 'absolute',
    ...defaultStyles.shadow_dark,
  },
  // icon: {
  //   opacity: 0.75,
  //   position: 'absolute',
  //   ...defaultStyles.shadow_dark,
  // },
  // marker: {
  //   bottom: 45, // to place tip of marker in center
  //   opacity: 0.8,
  // },
});

export default CoordinatesInfo;
