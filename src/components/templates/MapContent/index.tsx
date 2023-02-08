import React, { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { IconButton } from '@atoms';
import { ListCard } from '@molecules';
import { colors, defaultStyles } from '@constants';
import { getPlaceFullName } from '@utils';

// todo: replace initialRegion prop with initialCoordinates?
// todo (stretch): animate marker to center area when it's initially on the bottom portion of the screen when it's pressed (so that the ListCard doesn't hide the marker)
// todo (stretch): make the selected place marker look different from the rest (make it bigger, change color, etc.)

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  initialRegion: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
  // initialCoordinates: Coordinates;
  cardType: 'search_map' | 'submissions_map';
  isVisible: boolean;
  onPressPlaceCard: (place: any) => void;
}

const MapContent = ({
  places,
  initialRegion,
  // initialCoordinates,
  cardType,
  isVisible,
  onPressPlaceCard,
}: MapContentProps) => {
  console.log('MapContent initialRegion:', JSON.stringify(initialRegion, null, 2));
  const [selectedPlaceId, setSelectedPlaceId] = useState('');

  const mapRef = useRef(null);

  const isPlaceSelected = selectedPlaceId !== '';
  const selectedPlaceIndex = places.findIndex((place) => place._id === selectedPlaceId);
  const selectedPlace = places[selectedPlaceIndex];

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

  const onPressLocationButton = () => {
    console.log('onPressLocationButton:');
    mapRef.current?.animateToRegion(initialRegion, 1000);
    // * add logic animating to user's location
  };

  return (
    <View
      style={[styles.map_content_wrapper, { display: isVisible ? 'flex' : 'none', zIndex: isPlaceSelected ? 1 : 0 }]}
    >
      <MapView
        ref={mapRef}
        initialRegion={initialRegion}
        // initialRegion={getInitialRegion()}
        // region={}
        loadingEnabled
        // followsUserLocation
        showsUserLocation
        // showsPointsOfInterest={false}
        onMapReady={() => getUserLocation()}
        onTouchStart={() => console.log('START')}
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

          const placeName = getPlaceFullName(name, areaName);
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

      <IconButton // * should only show if user granted location permission
        icon={'gray_square'}
        onPress={onPressLocationButton}
        buttonStyle={styles.user_location_button}
      />

      {isPlaceSelected && (
        <View style={styles.map_card_wrapper}>
          <ListCard
            place={selectedPlace}
            userCoordinates={{ latitude: initialRegion.latitude, longitude: initialRegion.longitude }}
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
  },
  map_card_wrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    ...defaultStyles.shadow_dark,
  },
});

export default MapContent;
