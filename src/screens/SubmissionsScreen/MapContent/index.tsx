import React, { useRef } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
// import { useNavigation } from '@react-navigation/native';
import { colors } from '@constants';
import { getPlaceFullName } from '@utils';

// todo: create template

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  initialRegion: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
  // initialCoordinates: { latitude: number; longitude: number };
  isVisible: boolean;
  onPressPlaceCard: any;
}

const MapContent = ({
  places,
  initialRegion,
  // initialCoordinates,
  isVisible,
  onPressPlaceCard,
}: MapContentProps) => {
  // const navigation = useNavigation();

  const mapRef = useRef(null);

  const getUserLocation = () => {
    console.log('🧭 onMapReady getUserLocation:');
  };

  // const getInitialRegion = () => {
  //   console.log('MapContent getInitialRegion:');
  //   return { ...initialCoordinates, latitudeDelta: 0.09129671554403274, longitudeDelta: 0.066 };
  // };

  return (
    <MapView
      ref={mapRef}
      initialRegion={initialRegion}
      // initialRegion={getInitialRegion()}
      // region={}
      loadingEnabled
      showsUserLocation
      // showsPointsOfInterest={false}
      onMapReady={() => getUserLocation()}
      onTouchStart={() => console.log('onTouchStart')}
      // onTouchMove={() => console.log('onTouchMove')}
      // onPanDrag={() => console.log('onTouchStart')}
      // onRegionChangeComplete={(region) => onRegionChangeComplete(region)}
      loadingIndicatorColor={colors.SECONDARY}
      loadingBackgroundColor={colors.PRIMARY}
      compassOffset={{ x: -8, y: 100 }}
      style={[styles.map, { display: isVisible ? 'flex' : 'none' }]}
      // customMapStyle={mapStyles2}
    >
      {places.map((place) => {
        const {
          _id,
          name,
          areaName,
          // generalCategory,
          specificCategory,
          coordinates,
          // reviewState,
          // imageUrls,
          // mainImageUrl,
          // restroomImages,
          // imageCount,
          // restroomFeatures,
          // locationCount,
          // itemCount,
          // createdAt,
          // updateAt,
        } = place;

        const placeName = getPlaceFullName(name, areaName);

        return (
          <Marker
            key={_id}
            title={placeName}
            description={specificCategory}
            // image={TempMarkerImage}
            coordinate={coordinates}
            // centerOffset={{ x: 1000, y: 1000 }}
            // calloutOffset={{ x: 0, y: -10 }}
            // pinColor={colors.BLUE}
            // onCalloutPress={() => onPressCallout(_id, placeName)}
            onCalloutPress={() => onPressPlaceCard(_id, placeName)}
          />
        );
      })}
    </MapView>
  );
};

const styles = StyleSheet.create({
  map: {
    // position: 'absolute',
    height: '100%',
    width: '100%',
    // borderColor: 'red',
    // borderWidth: 5,
  },
});

export default MapContent;
