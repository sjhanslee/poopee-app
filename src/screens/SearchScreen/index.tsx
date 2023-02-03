import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { Heading, IconButton } from '@atoms';
import { ListContent, MapContent } from '@templates';
import Header from './Header';
import FilterModal from './FilterModal';
import FormModal from './FormModal';
import routes from '@routes';
import { colors, defaultStyles, fontColors, TEMP_INITIAL_REGION, TEMP_USER_COORDINATES } from '@constants';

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

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen = ({ navigation }: SearchScreenProps) => {
  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [places, setPlaces] = useState([]);
  const [formPlaceType, setFormPlaceType] = useState<'public_restroom' | 'place' | ''>('');
  const [showFormModal, setShowFormModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const isMapTab = currentTab === 'map';

  // const { loading, error, data } = useQuery(GET_PLACES_NEARBY, {
  //   variables: { coordinates: TEMP_USER_COORDINATES },
  //   onCompleted: () => {
  //     setPlaces(data.getPlacesNearby);
  //   },
  //   onError: () => {
  //     console.log('onError', error);
  //   },
  // });
  const { loading, error, data } = useQuery(GET_PLACES_WITHIN, {
    variables: { rectangle: { ...TEMP_INITIAL_REGION } }, // '/search/nearby?lat=40.75318&lon=-73.98225&state=all&placeType=all&gender=all&feature=all&minPrice=0&maxPrice=0&currency=USD&maxDistance=100&unit=metric&minCleanlinessLevel=2&minRating=4',
    onCompleted: () => {
      // console.log('onCompleted:', JSON.stringify(data, null, 2));
      setPlaces(data.getPlacesWithin); // ! temporarily commented out
    },
    onError: () => {
      console.log('onError', error);
    },
  });

  // todo: work on header
  useEffect(() => {
    navigation.setOptions({
      headerTransparent: isMapTab, // ! delete if unstable
      header: () => (
        <Header
          isMapTab={isMapTab}
          toggleCurrentTab={toggleCurrentTab}
          toggleFilterModalVisibility={toggleFilterModalVisibility}
        />
      ),
    });
  }, [navigation, isMapTab]);

  // * TAB
  const toggleCurrentTab = () => {
    setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  };

  // * PLACE CARD
  const goToPlaceDetailsScreen = (place: any) => {
    navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place });
  };

  const onPressPlaceCard = (place: any) => {
    goToPlaceDetailsScreen(place);
  };

  // * FILTER MODAL
  const toggleFilterModalVisibility = () => {
    setShowFilterModal((prevState) => !prevState);
  };

  // * FORM MODAL
  const toggleFormModalVisibility = () => {
    setShowFormModal((prevState) => !prevState);
  };

  const onPressAddPlaceButton = () => {
    Alert.alert(
      'What type of place is it?', // ! temp text (Is it a public restroom?)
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
    setFormPlaceType('public_restroom'); // * set formPlaceType
    toggleFormModalVisibility(); // * show form modal
  };

  // * when PLACE is selected after pressing 'Add place button'
  const onPressPlace = () => {
    setFormPlaceType('place'); // * set formPlaceType
    toggleFormModalVisibility(); // * show form modal
  };

  return (
    <View style={styles.screen_wrapper}>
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
        cardType={'search_map'}
        isVisible={isMapTab}
        onPressPlaceCard={onPressPlaceCard}
      />
      <ListContent
        places={places}
        userCoordinates={TEMP_USER_COORDINATES}
        cardType={'search_list'}
        isVisible={!isMapTab}
        onPressPlaceCard={onPressPlaceCard}
      />

      <IconButton icon={'add'} onPress={onPressAddPlaceButton} buttonStyle={styles.button_add_place} />

      {showFilterModal && <FilterModal isVisible={showFilterModal} onClose={toggleFilterModalVisibility} />}
      {showFormModal && (
        <FormModal
          isPublicRestroom={formPlaceType === 'public_restroom'}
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
    backgroundColor: colors.BACKGROUND,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  loading_indicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1,
    // borderColor: 'purple',
    // borderWidth: 5,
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
