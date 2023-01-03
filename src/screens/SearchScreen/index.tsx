import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { IconButton, Screen } from '@components';
import Header from './Header';
import MapContent from './MapContent';
import ListContent from './ListContent';
import FilterModal from './FilterModal';
import { defaultStyles } from '@constants';
import TEMP_PLACES from './TEMP_PLACES.json';
import { getCurrentTime, getOpenStatus, getPricePoint } from '@utils';
import FormModal from './FormModal';

// todo: fix error: Failed prop type: Invalid props.style key `elevation` supplied to `Image`
// todo: should fetch different info depending on map zoom level -> if it's too zoomed out, we'll show the clustered markers, and for ListContent we'll alert the users to zoom in closer to see lists
// todo: create mock markers on MapContent
// todo: design MapContent PlaceCard on Figma
// todo: work on FilterModal
// todo: fetch mock API
// todo: open_status needs to update when toggling currentTab

// const now = new Date();
// const currentHours = String(now.getHours()).padStart(2, '0');
// const currentMinutes = String(now.getMinutes()).padStart(2, '0');

interface SearchScreenProps {}

const SearchScreen = () => {
  // const [currentTime, setCurrentTime] = useState(`${currentHours}:${currentMinutes}`);
  // const [currentTime, setCurrentTime] = useState('20:20');
  const [places, setPlaces] = useState([]);
  const [filters, setFilters] = useState([]);
  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [isAddingPublicRestroom, setIsAddingPublicRestroom] = useState(false);

  // console.log(places.length);
  const CURRENT_TIME = useMemo(() => getCurrentTime(), [currentTab]);
  // const CURRENT_TIME = getCurrentTime();
  // console.log('CURRENT_TIME:', CURRENT_TIME);

  // console.log('places:', JSON.stringify(places, null, 2));
  // console.log('😍 currentTab:', currentTab);

  useEffect(() => {
    setTimeout(() => {
      // setFilters(TEMP_FILTER_LIST);
      // * adding openStatus and pricePoint to each place
      // ! not sure if good code
      const placesWithOpenStatusesAndPricePoints = TEMP_PLACES.data.map((place) => {
        const { name, locationDescriptor, isTemporarilyClosed, openingHours, isFree, cheapestItemInfo } = place;
        // const openStatus = isTemporarilyClosed ? 'temporarily_closed' : getOpenStatus(currentTime, openingHours);
        const openStatus = isTemporarilyClosed ? 'temporarily_closed' : getOpenStatus(CURRENT_TIME, openingHours);
        const pricePoint = getPricePoint(isFree, cheapestItemInfo);
        const placeName = locationDescriptor ? `${name} - ${locationDescriptor}` : name; // ! should just ask Josh to do this in backend?
        return { ...place, openStatus, pricePoint, placeName };
      });
      setPlaces(placesWithOpenStatusesAndPricePoints);
      // setPlaces(TEMP_PLACES.data);
    }, 1000);
    // fetch(
    //   '/search/nearby?lat=40.75318&lon=-73.98225&state=all&placeType=all&gender=all&feature=all&minPrice=0&maxPrice=0&currency=USD&maxDistance=100&unit=metric&minCleanlinessLevel=2&minRating=4',
    // )
    //   .then((res) => res.json())
    //   .then((res) => {
    //     setPlaces(res.data);
    //   });
    return () => console.log('SearchScreen UNMOUNT');
  }, []);

  const updateFilters = () => {};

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

  const onPressPublicRestroom = () => {
    console.log('SearchScreen onPressPublicRestroom:');
    setIsAddingPublicRestroom(true);
    toggleFormModalVisibility();
  };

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

      <MapContent places={places} isVisible={currentTab === 'map'} />
      <ListContent places={places} isVisible={currentTab === 'list'} />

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
    // borderColor: 'red',
    // borderWidth: 10,
  },
  button_add_place: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    ...defaultStyles.shadow_dark,
  },
});

export default SearchScreen;
