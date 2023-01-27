import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { Heading, IconButton, Screen } from '@components';
import Header from './Header';
import MapContent from './MapContent';
import ListContent from './ListContent';
import FilterModal from './FilterModal';
import FormModal from './FormModal';
import { defaultStyles, fontColors, TEMP_INITIAL_REGION, TEMP_USER_COORDINATES } from '@constants';
import TEMP_PLACES from './TEMP_PLACES.json';
import { convertDistanceFormat, getCurrentTime, getDistance, getOpenStatus, getPricePoint } from '@utils';

import { useQuery } from '@apollo/client';
import { GET_PLACES_NEARBY, GET_PLACES_WITHIN } from '@gql';

// todo: fix error: Failed prop type: Invalid props.style key `elevation` supplied to `Image`
// todo: should fetch different info depending on map zoom level -> if it's too zoomed out, we'll show the clustered markers, and for ListContent we'll alert the users to zoom in closer to see lists
// todo: create mock markers on MapContent
// todo: design MapContent PlaceCard on Figma
// todo: work on FilterModal
// todo: fetch mock API
// todo: open_status needs to update when toggling currentTab

// todo: add permissions
// todo: design mini place card on figma

interface SearchScreenProps {}

const SearchScreen = () => {
  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('list');
  const [places, setPlaces] = useState([]);
  // const [filters, setFilters] = useState([]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [isAddingPublicRestroom, setIsAddingPublicRestroom] = useState(false); // ! awkward name

  // console.log('SearchScreen places:', JSON.stringify(places, null, 2));

  // const { loading, error, data } = useQuery(GET_PLACES_NEARBY, {
  //   variables: { coordinates: TEMP_USER_COORDINATES },
  const { loading, error, data } = useQuery(GET_PLACES_WITHIN, {
    variables: { rectangle: { ...TEMP_INITIAL_REGION } },
    onCompleted: () => {
      console.log('onCompleted:', JSON.stringify(data, null, 2));
      // setPlaces(data.getPlacesNearby);
      setPlaces(data.getPlacesWithin);
      // todo: decide whether to 1) keep this + add pricePoint, openStatus, formatted floor name, category-related code here OR 2) remove everything
      // const placesWithDistance = data.getPlacesNearby.map((place) => {
      //   const distanceInKm = getDistance(
      //     [TEMP_USER_COORDINATES.latitude, TEMP_USER_COORDINATES.longitude],
      //     [place.coordinates.latitude, place.coordinates.longitude],
      //   );
      //   // * distance in text form (ex. "100m", "1.4km")
      //   const distance = convertDistanceFormat(distanceInKm);
      //   return { ...place, distance };
      // });
      // setPlaces(placesWithDistance);
    },
    onError: () => {
      console.log('onError', error);
    },
  });

  // useEffect(() => {
  //   setTimeout(() => {
  //     // setFilters(TEMP_FILTER_LIST);
  //     // * adding openStatus and pricePoint to each place
  //     // ! not sure if good code
  //     const placesWithOpenStatusesAndPricePoints = TEMP_PLACES.data.map((place) => {
  //       const { name, locationDescriptor, isTemporarilyClosed, openingHours, isFree, cheapestItemInfo } = place;
  //       // const openStatus = isTemporarilyClosed ? 'temporarily_closed' : getOpenStatus(currentTime, openingHours);
  //       const openStatus = isTemporarilyClosed ? 'temporarily_closed' : getOpenStatus(CURRENT_TIME, openingHours);
  //       const pricePoint = getPricePoint(isFree, cheapestItemInfo);
  //       const placeName = locationDescriptor ? `${name} - ${locationDescriptor}` : name; // ! should just ask Josh to do this in backend?
  //       return { ...place, openStatus, pricePoint, placeName };
  //     });
  //     setPlaces(placesWithOpenStatusesAndPricePoints);
  //     // setPlaces(TEMP_PLACES.data);
  //   }, 1000);
  //   // fetch(
  //   //   '/search/nearby?lat=40.75318&lon=-73.98225&state=all&placeType=all&gender=all&feature=all&minPrice=0&maxPrice=0&currency=USD&maxDistance=100&unit=metric&minCleanlinessLevel=2&minRating=4',
  //   // )
  //   //   .then((res) => res.json())
  //   //   .then((res) => {
  //   //     setPlaces(res.data);
  //   //   });
  //   return () => console.log('SearchScreen UNMOUNT');
  // }, []);

  const toggleCurrentTab = () => {
    setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  };

  const toggleFilterModalVisibility = () => {
    setShowFilterModal((prevState) => !prevState);
  };

  const toggleFormModalVisibility = () => {
    setShowFormModal((prevState) => !prevState);
  };

  const onPressAddPlaceButton = () => {
    Alert.alert(
      'What type of place is it?', // ! temp text
      'Choose from options', // ! temp text
      [
        { text: 'Public Restroom', onPress: onPressPublicRestroom, style: 'default' }, // style works only on iOS
        { text: 'Place', onPress: onPressPlace, style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  // * when PUBLIC RESTROOM is selected after pressing 'Add place button'
  const onPressPublicRestroom = () => {
    console.log('SearchScreen onPressPublicRestroom:');
    setIsAddingPublicRestroom(true);
    toggleFormModalVisibility();
  };

  // * when PLACE is selected after pressing 'Add place button'
  const onPressPlace = () => {
    console.log('SearchScreen onPressPlace:');
    setIsAddingPublicRestroom(false);
    toggleFormModalVisibility();
  };

  return (
    <View style={styles.screen_wrapper}>
      <Header
        isMapTab={currentTab === 'map'}
        toggleCurrentTab={toggleCurrentTab}
        toggleFilterModalVisibility={toggleFilterModalVisibility}
      />

      {loading && <ActivityIndicator style={styles.loading_indicator} />}
      {error && (
        <View style={styles.error_text_wrapper}>
          <Heading text={'ERROR LOADING'} style={styles.error_text} />
        </View>
      )}

      <MapContent
        places={places}
        initialRegion={TEMP_INITIAL_REGION}
        // initialCoordinates={TEMP_USER_COORDINATES}
        isVisible={currentTab === 'map'}
      />
      <ListContent places={places} userCoordinates={TEMP_USER_COORDINATES} isVisible={currentTab === 'list'} />

      <IconButton icon={'add'} onPress={onPressAddPlaceButton} buttonStyle={styles.button_add_place} />

      {showFilterModal && <FilterModal isVisible={showFilterModal} onClose={toggleFilterModalVisibility} />}
      {showFormModal && (
        <FormModal
          isPublicRestroom={isAddingPublicRestroom}
          isVisible={showFormModal}
          onClose={toggleFormModalVisibility}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    // borderColor: 'orange',
    // borderWidth: 10,
  },

  loading_indicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1,
    borderColor: 'purple',
    borderWidth: 5,
  },

  error_text_wrapper: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    // borderColor: 'green',
    // borderWidth: 20,
  },
  error_text: {
    flex: 0,
    color: fontColors.RED,
    borderColor: 'red',
    borderWidth: 5,
  },

  button_add_place: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    ...defaultStyles.shadow_dark,
  },
});

export default SearchScreen;
