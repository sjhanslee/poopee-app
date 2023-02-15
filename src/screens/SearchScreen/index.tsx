import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, AppState, StyleSheet, View } from 'react-native';
import { Heading, IconButton } from '@atoms';
import { ListContent, MapContent } from '@templates';
import Header from './Header';
import FilterModal from './FilterModal';
import FormModal from './FormModal';
import routes from '@routes';
import {
  colors,
  defaultStyles,
  fontColors,
  isAndroid,
  isIos,
  TEMP_INITIAL_REGION,
  TEMP_USER_COORDINATES,
} from '@constants';

import { useQuery } from '@apollo/client';
import { GET_PLACES_NEARBY, GET_PLACES_WITHIN } from '@gql';
// import { useGeolocation } from '@hooks';
import Geolocation from 'react-native-geolocation-service';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';

// * MAIN
// todo: when current location is far from New York (initial coordinates), screen focuses on current location right away but animateToCurrentLocation seems to not be completed so can't touch screen for 2000ms (setTimeout time)
// todo: see if you can get things to work without needing both isLocationDisabled and isAnimationEnabled (delete one ideally)
// todo: fetch data again when pressing 'search here' button (MapContent only?)
// todo: add permissions
// todo: should fetch different info depending on map zoom level -> if it's too zoomed out, we'll show the clustered markers, and for ListContent we'll alert the users to zoom in closer to see lists
// todo: work on FilterModal
// * AFTER MVP
// todo: fix error: Failed prop type: Invalid props.style key `elevation` supplied to `Image`
// todo: create mock markers on MapContent
// todo: open_status needs to update when toggling currentTab (not sure about this actually)
// todo: turn ListCard into a Bottom Sheet component (with or without third-party library)

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen = ({ navigation }: SearchScreenProps) => {
  // console.log('🔍1️⃣ SearchScreen:');
  // const { isLoading, errorMessage, coordinates, getGeolocation } = useGeolocation();
  const [isLoading, setIsLoading] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [coordinates, setCoordinates] = useState({ latitude: 40.735927, longitude: -73.990302 }); // * initial coordinates is user's general region (known thru some library I forget the name) 40.735927, -73.990302
  const [isLocationDisabled, setIsLocationDisabled] = useState(false); // * is playing the role of !hasPermissions
  // const [isAnimationDisabled, setIsAnimationDisabled] = useState(true); // ! delete
  const [isAnimationEnabled, setIsAnimationEnabled] = useState(false); // * initial state is 'false' to prevent animation when asking permission on mount

  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [places, setPlaces] = useState([]);
  const [formPlaceType, setFormPlaceType] = useState<'public_restroom' | 'place' | ''>('');
  const [showFormModal, setShowFormModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  const isMapTab = currentTab === 'map';

  console.log(
    '🔍1️⃣ SearchScreen isLocDis:',
    isLocationDisabled,
    'isAniEna',
    isAnimationEnabled,
    // 'isAniDis', // ! delete
    // isAnimationDisabled, // ! delete
    // '🔍1️⃣ SearchScreen isLoading:',
    // isLoading,
    // 'errorMessage',
    // errorMessage,
    'coordinates',
    JSON.stringify(coordinates, null, 2),
  );

  // const { loading, error, data } = useQuery(GET_PLACES_NEARBY, {
  //   variables: { coordinates: TEMP_USER_COORDINATES },
  //   onCompleted: () => setPlaces(data.getPlacesNearby),
  //   onError: () => console.log('onError', error),
  // });
  // const { loading, error, data, refetch } = useQuery(GET_PLACES_WITHIN, {
  //   variables: { rectangle: { ...TEMP_INITIAL_REGION } }, // '/search/nearby?lat=40.75318&lon=-73.98225&state=all&placeType=all&gender=all&feature=all&minPrice=0&maxPrice=0&currency=USD&maxDistance=100&unit=metric&minCleanlinessLevel=2&minRating=4',
  //   onCompleted: () => {
  //     // console.log('onCompleted length:', data.getPlacesWithin.length);
  //     console.log('onCompleted:', JSON.stringify(data.getPlacesWithin, null, 2));
  //     setPlaces(data.getPlacesWithin); // ! temporarily commented out
  //   },
  //   onError: () => {
  //     console.log('onError', error);
  //   },
  // });

  // useEffect(() => {
  //   console.log('SearchScreen useEffect refetch:');
  //   refetch();
  // }, []);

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

  useEffect(() => {
    // console.log('🔍 SearchScreen MOUNT: call NOTHING');
    // console.log('🔍 SearchScreen MOUNT: call getGeol');
    // getGeolocation();
    console.log('🔍 SearchScreen MOUNT: call onLoadScreen');
    onLoadScreen();
  }, []);

  // todo: add AppState-related useEffect
  const appStateRef = useRef(AppState.currentState);
  // console.log('0️⃣ appStateRef:', appStateRef.current);
  // console.log('0️⃣ AppState.currentState:', AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      // console.log('1️⃣ AppState.currentState:', AppState.currentState);
      // console.log('2️⃣ appStateRef.current:', appStateRef.current);
      // console.log('3️⃣ nextAppState:', nextAppState);
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        console.log('🚩🚩🚩 App has come to the foreground! 🚩🚩🚩');
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });

    return () => {
      console.log('🔍 SearchScreen AppState useEffect UNMOUNT');
      subscription.remove();
    };
  }, []);

  const getPermissions = async () => {
    console.log('🔍 SearchScreen getPermissions LINE_1:');
    try {
      // todo: check both ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION for android
      // ㄴ const checkPermission = isIos ? await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE) : await checkMultiple(...)
      const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      const checkPermission = await check(permission);
      console.log('🔍⭐️1️⃣ SearchScreen getPermissions checkPermission:', checkPermission);
      // if (checkPermission === RESULTS.UNAVAILABLE) {}; // ! HAVEN'T COME ACROSS THIS YET
      // if (checkPermission === RESULTS.LIMITED) {}; // ! HAVEN'T COME ACROSS THIS YET
      if (checkPermission === RESULTS.DENIED) {
        const requestPermission = await request(permission);
        console.log('🔍⭐️2️⃣ SearchScreen getPermissions requestPermission:', requestPermission);
        // if (requestPermission === RESULTS.DENIED) {}; // ! not sure if needed (android)
        return requestPermission === RESULTS.GRANTED;
      } else {
        return checkPermission === RESULTS.GRANTED;
      }
    } catch (error) {
      console.warn('🔍❌ SearchScreen getPermissions error', error);
      setIsLocationDisabled(true); // ! not sure if this makes sense
      // todo: setErrorMessage
      // todo: add "try again" Alert if this shows up
    }
  };

  // todo: delete trycatch statement if unnecessary
  const getUserCoordinates = () => {
    console.log('🔍 SearchScreen getUserCoordinates LINE_1:');
    // todo: find out why it's taking too long to getCurrentPosition on initial load (couple of seconds)
    const START_TIME = new Date();
    try {
      Geolocation.getCurrentPosition(
        (position) => {
          const { coords } = position;
          console.log(
            '🔍 SearchScreen getUserCoordinates success, coords:',
            // JSON.stringify(coords, null, 2)
          );
          const roundedLatitude = Math.round(coords.latitude * 1000000) / 1000000;
          const roundedLongitude = Math.round(coords.longitude * 1000000) / 1000000;
          setCoordinates({ latitude: roundedLatitude, longitude: roundedLongitude });
          setIsLocationDisabled(false); // todo: use this if necessary with AppState-related code
          // setIsAnimationDisabled(false); // ! delete
          setIsAnimationEnabled(true);
          // setErrorMessage('');
          const END_TIME = new Date();
          const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000;
          console.log('===========', SECONDS, 'SECONDS ===========');
        },
        (error) => {
          console.warn('🔍❌ SearchScreen getUserCoordinates getCurrentPosition error', error.message); // ✅ 3 times
          // setIsLocationDisabled(true); // ! delete? shouldn't update this state; user should be able to call getUserCoordinates again
          setErrorMessage(error.message);
          // todo: add "try again" Alert if this shows up
        },
        {
          enableHighAccuracy: true,
          timeout: 15000, // ! temp value
          maximumAge: 20000, // ! temp value
          // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
          // ! We already have to location permission which is more important)
        },
      );
    } catch (error) {
      console.warn('🔍❌ SearchScreen getUserCoordinates trycatch error', error);
      // setIsLocationDisabled(true); // ! delete? shouldn't update this state; user should be able to call getUserCoordinates again
      // todo: setErrorMessage
      // todo: add "try again" Alert if this shows up
    }
  };

  const onLoadScreen = async () => {
    console.log('🔍🔥 SearchScreen onLoadScreen LINE_1:');
    const hasPermission = await getPermissions();
    console.log('🔍🔥 SearchScreen onLoadScreen: hasPermission', hasPermission);
    if (hasPermission) {
      getUserCoordinates();
    } else {
      setIsLocationDisabled(true);
    }
    // console.log('🎉🎉🎉🎉🎉🎉🎉🎉');
    // setIsLocationDisabled(!hasPermission); // todo: use this if necessary with AppState-related code
    // setIsAnimationDisabled(!hasPermission); // ! delete
    // setIsAnimationEnabled(hasPermission)
  };

  const onReturnFromBackground = async () => {
    console.log('🔍💦 SearchScreen onReturnFromBackground LINE_1:');
    const hasPermission = await getPermissions();
    console.log('🔍💦 SearchScreen onReturnFromBackground: hasPermission', hasPermission);
    // setIsAnimationDisabled(true); // ! delete
    setIsAnimationEnabled(false); // * important that setIsAnimationEnabled is called before setIsLocationDisabled (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
    setIsLocationDisabled(!hasPermission); // todo: use this if necessary with AppState-related code
  };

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
      {/* {loading && <ActivityIndicator style={styles.loading_indicator} />}
      {error && (
        <View pointerEvents={'none'} style={styles.error_text_wrapper}>
          <Heading text={'ERROR LOADING'} style={styles.error_text} />
        </View>
      )} */}

      <MapContent
        places={places}
        // initialRegion={{ ...coordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }} // ! delete when ready
        // initialRegion={{ ...userCoordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }} // ! delete
        // initialRegion={TEMP_INITIAL_REGION} // ! delete
        // initialCoordinates={TEMP_USER_COORDINATES} // ! delete
        initialCoordinates={coordinates}
        cardType={'search_map'}
        isVisible={isMapTab}
        onPressPlaceCard={onPressPlaceCard}
        //
        isLocationDisabled={isLocationDisabled}
        // getGeolocation={getGeolocation}
        getUserCoordinates={getUserCoordinates}
        // isAnimationDisabled={isAnimationDisabled} // ! delete
        // setIsAnimationDisabled={setIsAnimationDisabled} // ! delete
        isAnimationEnabled={isAnimationEnabled}
        setIsAnimationEnabled={setIsAnimationEnabled}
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
    backgroundColor: 'black',
    opacity: 0.5,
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

  button_add_place: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    ...defaultStyles.shadow_dark,
  },
});

export default SearchScreen;
