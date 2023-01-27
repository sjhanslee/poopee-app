import React, { useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@components';
import routes from '@routes';
import { colors } from '@constants';
import { getPlaceFullName } from '@utils';

// todo: change all 'is___Visible' states to 'show___'
// todo: wip

interface MapContentProps {
  places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
  initialRegion: { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number };
  // initialCoordinates: { latitude: number; longitude: number };
  isVisible: boolean;
}

const MapContent = ({
  places,
  initialRegion,
  // initialCoordinates,
  isVisible,
}: MapContentProps) => {
  const navigation = useNavigation();

  const mapRef = useRef(null);

  const getUserLocation = () => {
    console.log('🧭 getUserLocation:');
  };

  // const getInitialRegion = () => {
  //   console.log('MapContent getInitialRegion:');
  //   return { ...initialCoordinates, latitudeDelta: 0.09129671554403274, longitudeDelta: 0.066 };
  // };

  const goToPlaceDetailsScreen = (place: any) => {
    navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place });
  };

  const onPressCallout = (place: any) => {
    console.log('MapContent onPressCallout');
    goToPlaceDetailsScreen(place);
  };

  return (
    <View style={[styles.map_content_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
      {/* <Text type={'heading'}>MapContent</Text> */}
      <MapView
        ref={mapRef}
        // provider="google"
        initialRegion={initialRegion}
        // initialRegion={getInitialRegion()}
        // region={}
        loadingEnabled
        showsUserLocation
        // showsPointsOfInterest={false}
        onMapReady={() => getUserLocation()}
        onTouchStart={() => console.log('START')}
        // onPanDrag={() => console.log('DRAG')}
        // onTouchMove={() => console.log('MOVE')}
        // onRegionChangeComplete={(region) => onRegionChangeComplete(region)}
        loadingIndicatorColor={colors.SECONDARY}
        loadingBackgroundColor={colors.PRIMARY}
        compassOffset={{ x: -8, y: 100 }}
        style={styles.map}
        // customMapStyle={mapStyles2}
      >
        {places.map((place) => {
          const {
            _id,
            name,
            areaName,
            generalCategory,
            specificCategory,
            coordinates,
            reviewState,
            imageUrls,
            items,
            floors,
          } = place;

          const placeName = getPlaceFullName(name, areaName);

          return (
            <Marker
              key={_id}
              title={name}
              description={specificCategory}
              // image={}
              coordinate={coordinates}
              // centerOffset={{ x: 1000, y: 1000 }}
              // calloutOffset={{ x: 0, y: -10 }}
              // pinColor={colors.BLUE}
              // onCalloutPress={() => onPressCallout(_id, placeName)}
              onCalloutPress={() => onPressCallout(place)}
            />
          );
        })}
      </MapView>
      {/* {places.map((place) => {
        const {
          _id,
          name,
          areaName,
          generalCategory,
          specificCategory,
          coordinates,
          reviewState,
          imageUrls,
          items,
          floors,
        } = place;
        return (
          <Pressable key={_id} onPress={() => onPressMarker(place)} style={styles.mock_marker}>
            <Text>{areaName ? name + ' - ' + areaName : name}</Text>
          </Pressable>
        );
      })} */}
    </View>
  );
};

const styles = StyleSheet.create({
  map_content_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'dodgerblue',
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  map: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    // borderColor: 'red',
    // borderWidth: 5,
  },
  // mock_marker: {
  //   borderColor: 'red',
  //   borderWidth: 5,
  // },
});

export default MapContent;
// import React from 'react';
// import { Pressable, StyleSheet, View } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { Text } from '@components';
// import routes from '@routes';

// // todo: change all 'is___Visible' states to 'show___'
// // todo: wip

// interface MapContentProps {
//   places: any; // ! should pass the least amount of info to MapContent? (MapContent doesn't need every detail from places)
//   isVisible: boolean;
// }

// const MapContent = ({ places, isVisible }: MapContentProps) => {
//   const navigation = useNavigation();

//   const onPressMarker = (placeInfo) => {
//     navigation.navigate(routes.PLACE_DETAILS, { basicPlaceInfo: placeInfo });
//   };

//   return (
//     <View style={[styles.content_wrapper, { display: isVisible ? 'flex' : 'none' }]}>
//       <Text type={'heading'}>MapContent</Text>
//       {places.map((place) => {
//         const { id, name, locationDescriptor, openStatus, isFree, cheapestItemInfo, pricePoint, placeName } = place;
//         return (
//           <Pressable key={id} onPress={() => onPressMarker(place)} style={styles.mock_marker}>
//             <Text>
//               {id} {placeName}
//             </Text>
//             {/* <Text>
//               {id} {locationDescriptor ? name + ' - ' + locationDescriptor : name}
//             </Text> */}
//             <Text>{openStatus}</Text>
//             <Text>{pricePoint}</Text>
//           </Pressable>
//         );
//       })}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   content_wrapper: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'dodgerblue',
//     // borderColor: 'blue',
//     // borderWidth: 5,
//   },
//   mock_marker: {
//     borderColor: 'red',
//     borderWidth: 5,
//   },
// });

// export default MapContent;
