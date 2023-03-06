import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, AppState, StyleSheet, View } from 'react-native';
// import Geolocation from 'react-native-geolocation-service';
import { useLazyQuery } from '@apollo/client';
import { Heading, IconButton, Text } from '@atoms';
import { ListContent, MapContent } from '@templates';
import Header from './Header';
import FilterModal from './FilterModal';
import FormModal from './FormModal';
import routes from '@routes';
import { ButtonFilterCategory, Coordinates, Filters, Gender, Region, RestroomFeature, RestroomType } from '@types';
import { GET_PLACES_NEARBY, GET_PLACES_WITHIN } from '@gql';
import { colors, defaultStyles, DEVICE_HEIGHT, DEVICE_WIDTH, fontColors } from '@constants';
import { getPermissions, getUserCoordinates, roundDecimalNumber } from '@utils';
// import { usePermissions } from '@hooks';
import { BASE_URL, TEMP_LOG_ON_BUILD } from '@env';
// import {} from  '@env'
console.log('BASE_URL:', BASE_URL);
console.log('TEMP_LOG_ON_BUILD:', TEMP_LOG_ON_BUILD);

// * DONE
// // fetch data again when moving map or pressing 'search here' button (MapContent only?) - completed 2/17/2023
// // add permissions - completed around 2/15/2023
// // open_status needs to update when toggling currentTab (not sure about this actually) -> it shouldn't actually (marked this todo as done)
// // see if you can get things to work without needing both isLocationDisabled and isAnimationEnabled (delete one ideally)
// * MAIN
// todo: work on FilterModal
// todo: when current location is far from New York (initial coordinates), screen focuses on current location right away but animateToCurrentLocation seems to not be completed so can't touch screen for 2000ms (setTimeout time)
// * AFTER MVP
// todo: should fetch different info depending on map zoom level -> if it's too zoomed out, we'll show the clustered markers, and for ListContent we'll alert the users to zoom in closer to see lists
// todo: fix error: Failed prop type: Invalid props.style key `elevation` supplied to `Image`
// todo: turn ListCard into a Bottom Sheet component (with or without third-party library)
// todo: create template for SearchScreen/SubmissionsScreen common layout
// todo: add Geolocation.watchPosition logic

let FETCH_START_TIME: Date; // ! only used for logging time taken to fetch data

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen = ({ navigation }: SearchScreenProps) => {
  // const { getPermissions2 } = usePermissions({ permissionType: 'location' });
  // const [isLoading, setIsLoading] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  // * if using GET_PLACES_NEARBY
  // const [searchCoordinates, setSearchCoordinates] = useState({ latitude: 40.735927, longitude: -73.990302 }); // * initial coordinates is user's general region (known thru some library I forget the name) 40.735927, -73.990302
  const [userCoordinates, setUserCoordinates] = useState<Coordinates | null>(null);
  // * if using GET_PLACES_WITHIN
  const [searchRegion, setSearchRegion] = useState<Region | null>(null); // 0.011902, 0.08368
  const [filters, setFilters] = useState<Filters>({
    genders: [], // 'male', 'female', 'unisex'
    restroomType: [], // 'shared', 'private'
    restroomFeature: [], // 'standard', 'accessible'
    // categories: { generalCategory: [], specificCategory: [] }, // ! temp
    categories: [],
    // categories: [
    //   {
    //     generalCategory: 'public',
    //     specificCategories: [],
    //     // specificCategories: ['public_restroom'],
    //   },
    // ], // ! uncomment when ready
    // openStatuses: ['open', 'closed', 'opens_soon'],
    // minRating: 4,
    // budget: [0, 10], // todo: find out how to incorporate currencies with this
    // maxDistance: 400, // todo: find out how to incorporate measuring unit system with this
  });
  const [isAnimatingToUserCoordinates, setIsAnimatingToUserCoordinates] = useState<boolean>(false);

  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [places, setPlaces] = useState([]);
  const [formPlaceType, setFormPlaceType] = useState<'public_restroom' | 'place' | ''>('');
  const [showFormModal, setShowFormModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const appStateRef = useRef(AppState.currentState);

  const isMapTab = currentTab === 'map';

  console.log(
    '🔍1️⃣ SearchScreen:',
    // 'userCoords',
    // JSON.stringify(userCoordinates, null, 2),
    // 'searchRegion',
    // JSON.stringify(searchRegion, null, 2),
    // 'isAnimating',
    // isAnimatingToUserCoordinates,
    // 'showFormModal',
    // showFormModal,
    // 'formPlaceType',
    // formPlaceType,
    // 'filters',
    JSON.stringify(filters, null, 2),
  );

  const [getPlaces, { loading, error, data }] = useLazyQuery(GET_PLACES_NEARBY, {
    variables: {
      coordinates: { latitude: searchRegion?.latitude, longitude: searchRegion?.longitude },
      genders: filters.genders,
      restroomType: filters.restroomType,
      restroomFeature: filters.restroomFeature,
      categories: filters.categories,
    },
    // notifyOnNetworkStatusChange: true,
    fetchPolicy: 'cache-first', //'cache-first' is default
    // defaultOptions: {},
    onCompleted: () => {
      console.log(
        '⭐️ GET_PLACES_NEARBY onCompleted:',
        JSON.stringify(searchRegion, null, 2),
        // data.getPlacesNearby.length,
        // JSON.stringify(data.getPlacesNearby, null, 2),
        'length',
        data.getPlacesNearby.length,
      );
      const FETCH_END_TIME = new Date();
      const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
      console.log('GET_PLACES_NEARBY *********', FETCH_SECONDS, 'SECONDS *********');
      setPlaces(data.getPlacesNearby);
    },
    onError: () => {
      console.log('GET_PLACES_NEARBY onError', error);
    },
  });
  // const [getPlaces, { loading, error, data }] = useLazyQuery(GET_PLACES_WITHIN, {
  //   variables: { rectangle: searchRegion, genders: filters.genders }, // '/search/nearby?lat=40.75318&lon=-73.98225&state=all&placeType=all&gender=all&feature=all&minPrice=0&maxPrice=0&currency=USD&maxDistance=100&unit=metric&minCleanlinessLevel=2&minRating=4',
  //   // notifyOnNetworkStatusChange: true,
  //   fetchPolicy: 'cache-first', //'cache-first' is default
  //   // defaultOptions: {},
  //   onCompleted: () => {
  //     console.log(
  //       '⭐️ GET_PLACES_WITHIN onCompleted:',
  //       JSON.stringify(searchRegion, null, 2),
  //       // data.getPlacesWithin.length,
  //       // JSON.stringify(data.getPlacesWithin, null, 2),
  //       'length',
  //       data.getPlacesWithin.length,
  //     );
  //     const FETCH_END_TIME = new Date();
  //     const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
  //     console.log('GET_PLACES_WITHIN *********', FETCH_SECONDS, 'SECONDS *********');
  //     setPlaces(data.getPlacesWithin);
  //   },
  //   onError: () => {
  //     console.log('GET_PLACES_WITHIN onError', error);
  //   },
  // });

  // * fetch-related useEffect
  useEffect(() => {
    console.log('🔍 SearchScreen fetch-related useEffect:');
    if (searchRegion) {
      console.log(
        '🔍🔍🔍💦💦💦💦💦💦💦💦💦💦💦💦💦 SearchScreen fetch-related useEffect getPlaces:',
        JSON.stringify(searchRegion, null, 2),
      );
      FETCH_START_TIME = new Date();
      // getPlaces();
    }
  }, [searchRegion, filters]);
  // }, [searchRegion?.latitude, searchRegion?.longitude, searchRegion?.latitudeDelta, searchRegion?.longitudeDelta]);

  // * Header-related useEffect
  useEffect(() => {
    console.log('🔍 SearchScreen Header-related useEffect:');
    navigation.setOptions({
      // headerTransparent: isMapTab, // ! delete if unstable
      header: () => (
        <Header
          initialFilters={filters}
          isMapTab={isMapTab}
          onPressTabButton={toggleCurrentTab}
          onApplyFilter={onApplyHeaderFilter}
          onPressFiltersButton={toggleFilterModalVisibility}
        />
      ),
    });
  }, [navigation, filters, isMapTab]);

  // * Location permission on mount
  useEffect(() => {
    // console.log('🔍 SearchScreen MOUNT: call NOTHING');
    console.log('🔍 SearchScreen Location permission-related useEffect MOUNT: call onLoadScreen');
    onLoadScreen();
    return () => console.log('🔍 SearchScreen UNMOUNT');
  }, []);

  // * AppState change event listener on mount
  useEffect(() => {
    console.log('🔍 SearchScreen AppState-related useEffect MOUNT');
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        console.log('🚩🔍🚩 App has come to the foreground! 🚩🔍🚩');
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      console.log('🔍 SearchScreen AppState useEffect UNMOUNT');
      subscription.remove();
    };
  }, []);

  const getUserCoordinatesAndSetSearchRegion = async () => {
    const result = await getUserCoordinates();
    console.log('⭐️⭐️⭐️ getUserCoordinatesAndSetSearchRegion result:', JSON.stringify(result, null, 2));
    if (typeof result !== 'string') {
      console.log('🔥🔥🔥 getUserCoordinatesAndSetSearchRegion update states:');
      setUserCoordinates(result);
      // ! delete if not needed (setSearchRegion should only be in onRegionChangeComplete?)
      if (searchRegion === null) {
        console.log('1️⃣1️⃣1️⃣ searchRegion is null: update region:');
        setSearchRegion({
          ...result,
          latitudeDelta: 0.00519,
          longitudeDelta: 0.005837,
          // latitudeDelta: 0.0051902,
          // longitudeDelta: 0.0058368,
        });
      }
      setIsAnimatingToUserCoordinates(true);
    } else {
      console.log('🔥🔥🔥❌❌❌ getUserCoordinatesAndSetSearchRegion error:', result);
      setErrorMessage(result);
    }
  };

  const watchId = useRef<number | null>(null);

  // todo: work on watchUserCoordinates
  // const watchUserCoordinates = () => {
  //   console.log('🔍 SearchScreen watchUserCoordinates LINE_1:');
  //   // todo: find out why it's taking too long to getCurrentPosition on initial load (10 seconds)
  //   const START_TIME = new Date();
  //   try {
  //     Geolocation.getCurrentPosition(
  //       (position) => {
  //         const { coords } = position;
  //         console.log(
  //           '🔍 SearchScreen watchUserCoordinates success, coords:',
  //           //
  //           JSON.stringify(coords, null, 2),
  //         );
  //         const roundedLatitude = Math.round(coords.latitude * 1000000) / 1000000;
  //         const roundedLongitude = Math.round(coords.longitude * 1000000) / 1000000;
  //         // setIsAnimatingToUserCoordinates(false); // ! delete if not needed here
  //         setUserCoordinates({ latitude: roundedLatitude, longitude: roundedLongitude });
  //         setSearchRegion({
  //           latitude: roundedLatitude,
  //           longitude: roundedLongitude,
  //           latitudeDelta: 0.0051902,
  //           longitudeDelta: 0.0058368,
  //         });
  //         // setErrorMessage('');
  //         const END_TIME = new Date();
  //         const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000;
  //         console.log('Geolocation.getCurrentPosition ===========', SECONDS, 'SECONDS ===========');
  //       },
  //       (error) => {
  //         console.warn('🔍❌ SearchScreen watchUserCoordinates getCurrentPosition error', error.message); // ✅ 3 times
  //         // setUserCoordinates(null); // ! delete? shouldn't update this state; user should be able to call watchUserCoordinates again
  //         setErrorMessage(error.message);
  //         // todo: add "try again" Alert if this shows up
  //       },
  //       {
  //         enableHighAccuracy: true,
  //         timeout: 15000, // ! temp value
  //         maximumAge: 20000, // ! temp value
  //         // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
  //         // ! We already have to location permission which is more important)
  //       },
  //     );
  //   } catch (error) {
  //     console.warn('🔍❌ SearchScreen watchUserCoordinates trycatch error', error);
  //     // setUserCoordinates(null); // ! delete? shouldn't update this state; user should be able to call watchUserCoordinates again
  //     // todo: setErrorMessage
  //     // todo: add "try again" Alert if this shows up
  //   }
  // };

  const onLoadScreen = async () => {
    try {
      console.log('🔍🔥 SearchScreen onLoadScreen LINE_1:');
      const hasPermission = await getPermissions('location');
      // const hasPermission = await getPermissions2();
      console.log('🔍🔥 SearchScreen onLoadScreen: hasPermission', hasPermission);
      if (hasPermission) {
        getUserCoordinatesAndSetSearchRegion();
      } else {
        setUserCoordinates(null);
      }
    } catch (err) {
      console.log('SearchScreen onLoadScreen err:', err);
    }
  };

  const onReturnFromBackground = async () => {
    try {
      console.log('🔍💦 SearchScreen onReturnFromBackground LINE_1:');
      const hasPermission = await getPermissions('location');
      // const hasPermission = await getPermissions2();
      console.log('🔍💦 SearchScreen onReturnFromBackground: hasPermission', hasPermission);
      setIsAnimatingToUserCoordinates(false); // * setIsAnimatingToUserCoordinates might have to be called before setUserCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        console.log('⭐️⭐️⭐️ onReturnFromBackground result:', JSON.stringify(result, null, 2));
        if (typeof result !== 'string') {
          console.log('🔥🔥🔥 onReturnFromBackground update states:');
          // setIsAnimatingToUserCoordinates(false);
          setUserCoordinates({ latitude: result.latitude, longitude: result.longitude });
          // setErrorMessage('');
        } else {
          console.log('🔥🔥🔥❌❌❌ onReturnFromBackground error:', result);
          setErrorMessage(result);
        }
      } else {
        setUserCoordinates(null);
      }
    } catch (err) {
      console.log('SearchScreen onReturnFromBackground err:', err);
    }
  };

  // * TAB
  const toggleCurrentTab = () => setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  // * PLACE CARD
  const goToPlaceDetailsScreen = (place: any) => navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place });
  const onPressPlaceCard = (place: any) => goToPlaceDetailsScreen(place);
  // * FILTER MODAL
  const toggleFilterModalVisibility = () => setShowFilterModal((prevState) => !prevState);
  // * FORM MODAL
  const toggleFormModalVisibility = () => setShowFormModal((prevState) => !prevState);
  const onPressAddPlaceButton = () => {
    Alert.alert(
      'What type of place is it?', // ! temp text (Is it a public restroom?)
      'Choose from options', // ! temp text
      [
        { text: 'Public Restroom', onPress: () => onPressPlaceType('public_restroom'), style: 'default' }, // style works only on iOS
        { text: 'Place', onPress: () => onPressPlaceType('place'), style: 'default' }, // style works only on iOS
        { text: 'Cancel', style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };
  // * when PUBLIC RESTROOM or PLACE is selected after pressing 'Add place button'
  const onPressPlaceType = (placeType: 'public_restroom' | 'place') => {
    // todo: find out why these two state updates are happening separately
    setFormPlaceType(placeType); // * set formPlaceType (this has to fire before toggleFormModalVisibility)
    toggleFormModalVisibility(); // * show form modal
  };
  const onPressCloseFormModal = () => {
    // todo: find out why these two state updates are happening separately
    toggleFormModalVisibility(); // * close form modal (this has to fire before setFormPlaceType)
    setFormPlaceType(''); // * initialize formPlaceType (not needed technically)
  };

  // todo: change isDifferentRegion logic (choose between 6 or 7 decimals. only compare either latitudeDelta or longitudeDelta (whichever is larger/being used?)) -> currently being rendered an extra time
  const onRegionChangeComplete = (region, details) => {
    if (searchRegion === null) {
      console.log('🔍✅ ✅ ✅ SearchScreen onRegionChangeComplete: searchRegion is null: RETURN');
      return;
    }
    const latitude = roundDecimalNumber(region.latitude);
    const longitude = roundDecimalNumber(region.longitude);
    const latitudeDelta = roundDecimalNumber(region.latitudeDelta);
    const longitudeDelta = roundDecimalNumber(region.longitudeDelta);
    console.log(
      '🔍✅ ✅ ✅ SearchScreen onRegionChangeComplete:',
      JSON.stringify({ latitude, longitude, latitudeDelta, longitudeDelta }, null, 2),
    );
    console.log('🔍✅ ✅ ✅ SearchScreen onRegionChangeComplete:', JSON.stringify(details, null, 2));
    console.log('🔍✅ ✅ ✅ SearchScreen onRegionChangeComplete:', details?.isGesture);
    const isDifferentLatitude = latitude !== searchRegion?.latitude;
    console.log('isDifferentLatitude:', isDifferentLatitude);
    const isDifferentLongitude = longitude !== searchRegion?.longitude;
    console.log('isDifferentLongitude:', isDifferentLongitude);
    const latitudeDeltaDividedByHeight = latitudeDelta / (DEVICE_HEIGHT - 88);
    console.log('DEVICE_HEIGHT:', DEVICE_HEIGHT);
    console.log('latitudeDeltaDividedByHeight:', latitudeDeltaDividedByHeight);
    const longitudeDeltaDividedByWidth = longitudeDelta / DEVICE_WIDTH;
    console.log('DEVICE_WIDTH:', DEVICE_WIDTH);
    console.log('longitudeDeltaDividedByWidth:', longitudeDeltaDividedByWidth);
    const isUsingLongitudeDelta = longitudeDeltaDividedByWidth > latitudeDeltaDividedByHeight;
    console.log('isUsingLongitudeDelta:', isUsingLongitudeDelta);
    const isDifferentDelta = isUsingLongitudeDelta
      ? longitudeDelta !== searchRegion?.longitudeDelta
      : latitudeDelta !== searchRegion?.latitudeDelta;
    console.log('isDifferentDelta:', isDifferentDelta);
    // const isDifferentDelta =
    //   latitudeDelta !== searchRegion?.latitudeDelta || longitudeDelta !== searchRegion?.longitudeDelta;
    const isDifferentRegion = isDifferentLatitude || isDifferentLongitude || isDifferentDelta;
    console.log('isDifferentRegion:', isDifferentRegion);
    if (isDifferentRegion) {
      console.log(
        '😈 DIFF REGION',
        JSON.stringify(searchRegion, null, 2),
        'NEW',
        JSON.stringify({ latitude, longitude, latitudeDelta, longitudeDelta }, null, 2),
      );
      setSearchRegion({ latitude, longitude, latitudeDelta, longitudeDelta });
    }
  };

  // todo
  const onApplyFilters = (updatedFilters: Filters) => {
    setFilters(updatedFilters); // * update filters state
    toggleFilterModalVisibility(); // * close filter modal
  };

  // * for Header filter buttons // ! rename to onApplyFilter
  const onApplyHeaderFilter = (
    filterCategory: ButtonFilterCategory,
    selectedButton: Gender | RestroomType | RestroomFeature,
  ) => {
    setFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };
      const prevFilterCategory: (Gender | RestroomType | RestroomFeature)[] = prevFilters[filterCategory];
      const isDeselecting = prevFilterCategory.includes(selectedButton);
      // console.log('onApplyHeaderFilter isDeselecting:', isDeselecting);
      // * deselecting
      if (isDeselecting) {
        updatedFilters[filterCategory] = prevFilters[filterCategory].filter((el) => el !== selectedButton);
      }
      // * selecting
      else {
        const updatedFilterCategory = [...updatedFilters[filterCategory], selectedButton];
        updatedFilters[filterCategory] = updatedFilterCategory;
      }
      return updatedFilters;
    });
  };

  return (
    <View style={styles.screen_wrapper}>
      {loading && (
        <View pointerEvents={'none'} style={styles.loading_indicator_wrapper}>
          <ActivityIndicator style={styles.loading_indicator} />
        </View>
      )}
      {error && (
        <View pointerEvents={'none'} style={styles.error_text_wrapper}>
          <Heading text={'ERROR LOADING'} style={styles.error_text} />
        </View>
      )}

      <MapContent
        places={places}
        userCoordinates={userCoordinates}
        cardType={'search_map'}
        isAnimatingToUserCoordinates={isAnimatingToUserCoordinates}
        isVisible={isMapTab}
        getUserCoordinates={getUserCoordinatesAndSetSearchRegion}
        onPressPlaceCard={onPressPlaceCard}
        onRegionChangeComplete={onRegionChangeComplete}
      />
      <ListContent
        places={places}
        userCoordinates={userCoordinates}
        cardType={'search_list'}
        // loading={loading}
        isVisible={!isMapTab}
        ListHeaderComponent={() => (
          <View style={styles.list_header_wrapper}>
            <Text type={'label'}>{places.length} places</Text>
          </View>
        )}
        onPressPlaceCard={onPressPlaceCard}
      />

      <IconButton
        icon={'add'} //
        isFloating
        onPress={onPressAddPlaceButton}
        buttonStyle={styles.button_add_place}
      />

      {showFilterModal && (
        <FilterModal
          initialFilters={filters}
          isVisible={showFilterModal}
          onApply={onApplyFilters}
          onClose={toggleFilterModalVisibility}
        />
      )}
      {showFormModal && (
        <FormModal
          isPublicRestroom={formPlaceType === 'public_restroom'}
          isVisible={showFormModal}
          onClose={onPressCloseFormModal}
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

  loading_indicator_wrapper: {
    position: 'absolute',
    top: 16,
    right: 16,
    // top: 0,
    // right: 0,
    // bottom: 0,
    // left: 0,
    // justifyContent: 'center',
    // alignItems: 'center',
    zIndex: 1,
    // borderColor: 'red',
    // borderWidth: 5,
    // backgroundColor: 'black',
    // opacity: 0.5,
  },
  loading_indicator: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },

  error_text_wrapper: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    borderColor: 'green',
    borderWidth: 20,
  },
  error_text: {
    flex: 0,
    color: fontColors.RED,
    borderColor: 'red',
    borderWidth: 5,
  },

  list_header_wrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },

  button_add_place: {
    position: 'absolute',
    right: 8,
    bottom: 8,
  },
});

export default SearchScreen;
