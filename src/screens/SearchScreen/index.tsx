import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, AppState, StyleSheet, View } from 'react-native';
import { useLazyQuery } from '@apollo/client';
import Header from './Header';
import FilterModal from './FilterModal';
import { Button, Heading, IconButton, Text } from '@atoms';
import { ListContent, MapContent } from '@templates';
import routes from '@routes';
import {
  ButtonFilterCategory,
  Coordinates,
  CurrentTime,
  Filters,
  Gender,
  Region,
  RestroomFeature,
  RestroomType,
} from '@types';
import { GET_PLACES_NEARBY } from '@gql';
import { colors, DEVICE_HEIGHT, DEVICE_WIDTH, fontColors, isProduction } from '@constants';
import { useToggle, useTranslation } from '@hooks';
import { getCurrentTime, getOpenStatus, getPermissions, getUserCoordinates, roundDecimalNumber } from '@utils';
// import { BASE_URL, TEMP_LOG_ON_BUILD } from '@env'; // ! delete
// console.log('BASE_URL:', BASE_URL); // ! delete
// console.log('TEMP_LOG_ON_BUILD:', TEMP_LOG_ON_BUILD); // ! delete

// * DONE
// // fetch data again when moving map or pressing 'search here' button (MapContent only?) - completed 2/17/2023
// // add permissions - completed around 2/15/2023
// // open_status needs to update when toggling currentTab (not sure about this actually) -> it shouldn't actually (marked this todo as done)
// // see if you can get things to work without needing both isLocationDisabled and isAnimationEnabled (delete one ideally)
// // todo: work on FilterModal
// // todo: change query limit from 100 to 200 (10/10/2023)
// * MAIN
// todo: when current location is far from New York (initial coordinates), screen focuses on current location right away but animateToCurrentLocation seems to not be completed so can't touch screen for 2000ms (setTimeout time)
// * AFTER MVP
// todo: should fetch different info depending on map zoom level -> if it's too zoomed out, we'll show the clustered markers, and for ListContent we'll alert the users to zoom in closer to see lists
// ㄴ will need latitudeDelta and longitudeDelta info for this reason
// todo: create template for SearchScreen/AdminScreen common layout
// todo: add Geolocation.watchPosition logic

// todo: change marker design -> users should be able to tell what type of place it is before pressing on marker (10/2/2023)
// todo: provide distance in imperial units as well
// todo: decide whether to get rid of horizontal scrollview at top in MapContent
// todo: turn ListCard into a Bottom Sheet component (with or without third-party library)
// todo: install third-party library to implement horizontal scrollview of images in ViewImageScreen (10/5/2023)

// let FETCH_START_TIME: Date; // ! only used for logging time taken to fetch data
// const LIMIT: number = 1;

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen = ({ navigation }: SearchScreenProps) => {
  // * ⭐️CUSTOM HOOKS
  const [showFilterModal, toggleFilterModal] = useToggle();
  const { t } = useTranslation();

  // * ⭐️STATES
  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [userCoordinates, setUserCoordinates] = useState<Coordinates | null>(null);
  // * need to use searchRegion for both GET_PLACES_NEARBY AND GET_PLACES_WITHIN since we will need latitudeDelta & longitudeDelta (zoom level info) for fetching more places in ListContent's scrollToEnd
  const [searchRegion, setSearchRegion] = useState<Region | null>(null); // 0.011902, 0.08368 // 40.741296, -73.989535 (madison square park)
  const [filters, setFilters] = useState<Filters>({
    genders: [], // 'male', 'female', 'unisex'
    restroomTypes: [], // 'shared', 'private'
    restroomFeatures: [], // 'standard', 'accessible'
    categories: [], // [{ generalCategory: 'arts_and_entertainment', specificCategories: ['art_center'] }]
  });
  // const [offset, setOffset] = useState<number>(0);
  // console.log('🤥 offset:', offset);
  const [places, setPlaces] = useState([]); // todo: find out if I can get rid of this state (and just use data.getPlacesNearby)
  const [showOpenPlacesOnly, setShowOpenPlacesOnly] = useState<boolean>(false);
  const [showFreePlacesOnly, setShowFreePlacesOnly] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isAnimatingToUserCoordinates, setIsAnimatingToUserCoordinates] = useState<boolean>(false); // todo: find out if I can get rid of this state
  const [noResults, setNoResults] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<CurrentTime>({ day: null, time: null });
  // console.log('SearchScreen currentTime:', JSON.stringify(currentTime, null, 2));

  // todo (after MVP): solve aspect ratio-related issue
  // const [imageAspectRatios, setImageAspectRatios] = useState<number[][]>([]);

  // * ⭐️REFS
  const appStateRef = useRef(AppState.currentState);
  // const watchId = useRef<number | null>(null);

  // * ⭐️VARIABLES
  const isMapTab: boolean = currentTab === 'map';
  const hasError: boolean = errorMessage.length > 0;
  // const noFilters: boolean =
  //   !filters.genders.length &&
  //   !filters.restroomTypes.length &&
  //   !filters.restroomFeatures.length &&
  //   !filters.categories.length;

  useEffect(() => {
    if (data?.getPlacesNearby === undefined) return;
    if (showOpenPlacesOnly && showFreePlacesOnly) {
      // console.log('1️⃣');
      const newPlaces = data.getPlacesNearby.filter((place) => {
        const { openingHours, isFree } = place;
        const openStatus = getOpenStatus(openingHours);
        return (openStatus === 'open' || openStatus === 'closes_soon') && isFree;
      });
      setPlaces(newPlaces);
    } else if (showOpenPlacesOnly) {
      // console.log('2️⃣');
      const newPlaces = data.getPlacesNearby.filter((place) => {
        const openStatus = getOpenStatus(place.openingHours);
        return openStatus === 'open' || openStatus === 'closes_soon';
      });
      setPlaces(newPlaces);
    } else if (showFreePlacesOnly) {
      // console.log('3️⃣');
      const newPlaces = data.getPlacesNearby.filter((place) => {
        return place.isFree;
      });
      setPlaces(newPlaces);
    } else {
      // console.log('4️⃣');
      setPlaces(data.getPlacesNearby);
    }
  }, [showOpenPlacesOnly, showFreePlacesOnly]);

  // console.log(
  //   // '🔍⭐️ SearchScreen:',
  //   // 'USER_COORDS',
  //   // JSON.stringify(userCoordinates, null, 2),
  //   // 'SEARCH_REGION',
  //   // JSON.stringify(searchRegion, null, 2),
  //   // 'IS_ANIMATING',
  //   // isAnimatingToUserCoordinates,
  //   // 'FILTERS',
  //   // JSON.stringify(filters, null, 2),
  //   'PLACES',
  //   JSON.stringify(places, null, 2),
  // );

  // * ⭐️GRAPHQL APOLLO CLIENT HOOK
  const [getPlaces, { loading, error, data, refetch }] = useLazyQuery(GET_PLACES_NEARBY, {
    variables: {
      coordinates: { latitude: searchRegion?.latitude, longitude: searchRegion?.longitude },
      genders: filters.genders,
      restroomTypes: filters.restroomTypes,
      restroomFeatures: filters.restroomFeatures,
      categories: filters.categories,
      reviewStates: [], // * is empty array since approved places with suggested edits are 'pending', not 'approved')
      publishStates: ['published'],
      // limit: LIMIT,
      // offset: offset,
      limit: 200,
      // offset: 0,
    },
    // notifyOnNetworkStatusChange: true,
    // fetchPolicy: 'cache-first', //'cache-first' is default
    fetchPolicy: 'no-cache', // ! temp
    // defaultOptions: {},
    onCompleted: () => {
      // console.log(
      //   '🔍🔥 GET_PLACES_NEARBY onCompleted:',
      //   'SEARCH_COORDS',
      //   JSON.stringify({ latitude: searchRegion?.latitude, longitude: searchRegion?.longitude }, null, 2),
      //   'getPlacesNearby',
      //   JSON.stringify(data.getPlacesNearby, null, 2),
      //   'length',
      //   data.getPlacesNearby.length,
      // );
      // const FETCH_END_TIME = new Date();
      // const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
      // console.log('🔍🔥⏰ GET_PLACES_NEARBY *********', FETCH_SECONDS, 'SECONDS *********');
      // todo (after MVP): solve aspect ratio-related issue
      // const getImageAspectRatios = async () => {
      //   console.log('📷 getImageAspectRatios: 1️');
      //   const aspectRatios = await Promise.all(
      //     // [{ url: data.getPlacesNearby.mainImageUrl }, ...data.getPlacesNearby.restroomImages].map((image) => {
      //     data.getPlacesNearby.forEach((place, index) => {
      //       const { mainImageUrl, restroomImages } = place;
      //       [{ url: mainImageUrl || '' }, ...restroomImages].map((image) => {
      //         return new Promise((resolve, reject) => {
      //           Image.getSize(
      //             image.url,
      //             (width, height) => {
      //               try {
      //                 console.log('📷 getImageAspectRatios: 2');
      //                 const aspectRatio = parseFloat((width / height).toFixed(2)); // * rounded to 2 decimal places
      //                 console.log(index, place.name, 'aspectRatio:', aspectRatio);
      //                 resolve(aspectRatio);
      //               } catch (err) {
      //                 console.log(index, '1️⃣ ❌❌❌ err:', JSON.stringify(err, null, 2));
      //                 reject(err);
      //               }
      //             },
      //             (err) => {
      //               console.log('INDEX', index, '2️⃣ ❌❌❌ err:', err.message);
      //               reject(err);
      //             },
      //           );
      //         });
      //       });
      //     }),
      //   )
      //     .catch((err) => {
      //       console.log('3️⃣ ❌❌❌ err:', err.message);
      //       // Alert.alert(`ListCard err: ${err.message}`);
      //     })
      //     .finally(() => {
      //       console.log('🍇🍇🍇 aspectRatios:', JSON.stringify(aspectRatios, null, 2));
      //       // setImageAspectRatios(aspectRatios as number[]);
      //     });
      // };
      // getImageAspectRatios();
      if (data.getPlacesNearby.length === 0) {
        setNoResults(true);
        setPlaces([]); // ! not sure if necessary
        return;
      }
      setPlaces(data.getPlacesNearby);
      // setPlaces((prevPlaces) => {
      //   return [...prevPlaces, ...data.getPlacesNearby];
      // });
    },
    onError: () => {
      // Alert.alert(`GET_PLACES_NEARBY error: ${error.message}`);
      // console.log('error:', error?.networkError?.result?.errors[0].message);
      if (error?.message) {
        setErrorMessage(
          isProduction
            ? t('common.error_alert_message')
            : `SearchScreen GET_PLACES_NEARBY onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
        );
      }
    },
  });

  // * get current time
  useEffect(() => {
    const { day, time } = getCurrentTime('search1');
    setCurrentTime({ day, time });
  }, []);

  // * fetch-related useEffect
  useEffect(() => {
    // console.log('🔍1️⃣ SearchScreen fetch-related useEffect:');
    if (searchRegion) {
      // if (!initialRef.current) {
      // console.log('🔍1️⃣ 💦💦💦 SearchScreen fetch-related useEffect getPlaces:', JSON.stringify(searchRegion, null, 2));
      getPlaces();
      // FETCH_START_TIME = new Date();
      // fetchPlaces();
    }
  }, [searchRegion?.latitude, searchRegion?.longitude, searchRegion?.longitudeDelta, filters]);

  // useEffect(() => {
  //   console.log('💯💯💯 OFFSET + 1 💯💯💯');
  //   setOffset((prevOffset) => {
  //     return prevOffset + LIMIT;
  //   });
  // }, [places]);

  // const fetchPlaces = () => {
  //   console.log('🚨🚨🚨 FETCH PLACES 🚨🚨🚨');
  //   FETCH_START_TIME = new Date();
  //   getPlaces();
  //   // setOffset((prevOffset) => {
  //   //   return prevOffset + LIMIT;
  //   // });
  // };

  // * error message-related useEffect
  useEffect(() => {
    // console.log('🔍2️⃣ SearchScreen error message-related useEffect:');
    if (errorMessage) {
      Alert.alert(errorMessage);
    }
  }, [errorMessage]);

  // * Header-related useEffect
  useEffect(() => {
    // console.log('🔍3️⃣ SearchScreen Header-related useEffect:');
    navigation.setOptions({
      headerTransparent: isMapTab, // ! delete if unstable
      header: () => (
        <Header
          initialFilters={filters}
          isMapTab={isMapTab}
          showOpenPlacesOnly={showOpenPlacesOnly}
          showFreePlacesOnly={showFreePlacesOnly}
          onPressTabButton={toggleCurrentTab}
          onPressOpen={toggleOpenPlacesOnlyState}
          onPressFree={toggleFreePlacesOnlyState}
          onApplyFilter={onApplyHeaderFilter}
          onPressFiltersButton={toggleFilterModal}
        />
      ),
    });
  }, [navigation, filters, isMapTab, showOpenPlacesOnly, showFreePlacesOnly, toggleFilterModal]);

  // const onPressOpen = () => {
  //   toggleOpenPlacesOnlyState()
  // }

  const toggleOpenPlacesOnlyState = () => {
    setShowOpenPlacesOnly((prevState) => !prevState);
  };

  const toggleFreePlacesOnlyState = () => {
    setShowFreePlacesOnly((prevState) => !prevState);
  };

  // * Location permission on mount
  useEffect(() => {
    // console.log('🔍4️⃣ SearchScreen Location permission-related useEffect MOUNT: call onLoadScreen');
    onLoadScreen();
    // return () => console.log('🔍4️⃣ SearchScreen UNMOUNT');
  }, []);

  // * AppState change event listener on mount
  useEffect(() => {
    // console.log('🔍5️⃣ SearchScreen AppState-related useEffect MOUNT');
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        // console.log('🔍5️⃣ SearchScreen AppState-related useEffect 🚩🔍🚩 App "background" -> "foreground"! 🚩🔍🚩');
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      // console.log('🔍5️⃣ SearchScreen AppState useEffect UNMOUNT');
      subscription.remove();
    };
  }, []);

  const getUserCoordinatesAndSetSearchRegion = async () => {
    // console.log('🔍🔧3️⃣ ℹ️ SearchScreen getUserCoordinatesAndSetSearchRegion LINE_1:');
    const result = await getUserCoordinates();
    if (typeof result !== 'string') {
      // console.log('🔍🔧3️⃣ ℹ️ ✅ SearchScreen getUserCoordinatesAndSetSearchRegion update USER_COORDS:');
      setUserCoordinates(result);
      // ! delete if not needed (setSearchRegion should only be in onRegionChangeComplete?)
      if (searchRegion === null) {
        // console.log(
        //   '🔍🔧3️⃣ ℹ️ ✅✅ SearchScreen getUserCoordinatesAndSetSearchRegion searchRegion is null: update SEARCH_REGION & IS_ANIMATING:',
        // );
        setSearchRegion({
          ...result,
          latitudeDelta: 0.00519, // 0.0051902
          longitudeDelta: 0.005837, // 0.0058368
        });
      }
      setIsAnimatingToUserCoordinates(true);
    } else {
      // console.log('🔍🔧3️⃣ ℹ️ ❌ getUserCoordinatesAndSetSearchRegion error:', result);
      setErrorMessage(`getUserCoordinatesAndSetSearchRegion -> getUserCoordinates error: ${result}`);
    }
  };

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
      // console.log('🔍🔧1️⃣ 🏁 SearchScreen onLoadScreen LINE_1:');
      const hasPermission = await getPermissions('location');
      // console.log('🔍🔧1️⃣ 🏁✅ SearchScreen onLoadScreen: hasPermission', hasPermission);
      if (hasPermission) {
        getUserCoordinatesAndSetSearchRegion();
      } else {
        setUserCoordinates(null);
      }
    } catch (err) {
      // console.log('🔍🔧1️⃣ 🏁❌ SearchScreen onLoadScreen err:', err);
      setErrorMessage(`onLoadScreen -> getPermissions error: ${err}`);
    }
  };

  const onReturnFromBackground = async () => {
    try {
      // console.log('🔍🔧2️⃣ 🔙 SearchScreen onReturnFromBackground LINE_1:');
      const hasPermission = await getPermissions('location');
      // console.log('🔍🔧2️⃣ 🔙 SearchScreen onReturnFromBackground: hasPermission', hasPermission);
      setIsAnimatingToUserCoordinates(false); // * setIsAnimatingToUserCoordinates might have to be called before setUserCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        // console.log('🔍🔧2️⃣ 🔙 SearchScreen onReturnFromBackground result:', JSON.stringify(result, null, 2));
        if (typeof result !== 'string') {
          // console.log('🔍🔧2️⃣ 🔙 ✅ SearchScreen onReturnFromBackground update states:');
          // setIsAnimatingToUserCoordinates(false);
          setUserCoordinates({ latitude: result.latitude, longitude: result.longitude });
          // setErrorMessage('');
        } else {
          // console.log('🔍🔧2️⃣ 🔙 ❌ SearchScreen onReturnFromBackground error:', result);
          setErrorMessage(`onReturnFromBackground -> getUserCoordinates error: ${result}`);
        }
      } else {
        setUserCoordinates(null);
      }
    } catch (err) {
      // console.log('🔍🔧2️⃣ 🔙 ❌ SearchScreen onReturnFromBackground err:', err);
      setErrorMessage(`onReturnFromBackground -> getPermissions error: ${err}`);
    }
  };

  // * TAB
  const toggleCurrentTab = () => setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  // * PLACE CARD
  // ! delete
  // const goToPlaceDetailsScreen = (place: any) => navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place });
  const goToPlaceDetailsScreen = (place: any) =>
    navigation.navigate(routes.PLACE_DEETS, { placeBasicInfo: place, isAdmin: false });
  // navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place, isAdmin: false });
  const onPressPlaceCard = (place: any) => goToPlaceDetailsScreen(place);

  // todo: change isDifferentRegion logic (choose between 6 or 7 decimals. only compare either latitudeDelta or longitudeDelta (whichever is larger/being used?)) -> currently being rendered an extra time
  const onRegionChangeComplete = (region, details) => {
    // console.log('🔍🔧4️⃣ 🌏 SearchScreen onRegionChangeComplete LINE_1:');
    if (searchRegion === null) {
      // console.log('🔍🔧4️⃣ 🌏 ❌ SearchScreen onRegionChangeComplete: searchRegion is null: RETURN');
      return;
    }
    const latitude = roundDecimalNumber(region.latitude);
    const longitude = roundDecimalNumber(region.longitude);
    const latitudeDelta = roundDecimalNumber(region.latitudeDelta);
    const longitudeDelta = roundDecimalNumber(region.longitudeDelta);
    // console.log(
    //   '🔍🔧4️⃣ 🌏 SearchScreen onRegionChangeComplete:',
    //   JSON.stringify({ latitude, longitude, latitudeDelta, longitudeDelta }, null, 2),
    // );
    // console.log('🔍🔧4️⃣ SearchScreen onRegionChangeComplete:', JSON.stringify(details, null, 2));
    // console.log('🔍🔧4️⃣ SearchScreen onRegionChangeComplete:', details?.isGesture);
    const isDifferentLatitude = latitude !== searchRegion?.latitude;
    const isDifferentLongitude = longitude !== searchRegion?.longitude;
    const latitudeDeltaDividedByHeight = latitudeDelta / (DEVICE_HEIGHT - 88);
    const longitudeDeltaDividedByWidth = longitudeDelta / DEVICE_WIDTH;
    const isUsingLongitudeDelta = longitudeDeltaDividedByWidth > latitudeDeltaDividedByHeight;
    const isDifferentDelta = isUsingLongitudeDelta
      ? longitudeDelta !== searchRegion?.longitudeDelta
      : latitudeDelta !== searchRegion?.latitudeDelta;
    const isDifferentRegion = isDifferentLatitude || isDifferentLongitude || isDifferentDelta;
    // isDifferentLatitude && console.log('isDiffLat:', isDifferentLatitude);
    // isDifferentLongitude && console.log('isDiffLon:', isDifferentLongitude);
    // console.log('latDeltaDividedByHeight:', latitudeDeltaDividedByHeight);
    // console.log('lonDeltaDividedByWidth:', longitudeDeltaDividedByWidth);
    // console.log('isUsingLonDelta:', isUsingLongitudeDelta);
    // isDifferentDelta && console.log('isDiffDelta:', isDifferentDelta);
    // console.log('IS_DIFF_REGION:', isDifferentRegion);
    if (isDifferentDelta) {
      setSearchRegion((prevRegion) => ({ ...prevRegion, latitudeDelta })); // update latitudeDelta -> need it for positioning selected marker at top area of map
      // setSearchRegion((prevRegion) => ({ ...prevRegion, latitudeDelta, longitudeDelta }));
    }
    if (isDifferentRegion) {
      // console.log(
      //   '🔍🔧4️⃣ 🌏 ✅ 😈 DIFF REGION, INIT:',
      //   JSON.stringify(searchRegion, null, 2),
      //   'NEW',
      //   JSON.stringify({ latitude, longitude, latitudeDelta, longitudeDelta }, null, 2),
      // );
      // todo: uncomment setSearchRegion below after https://github.com/heypoopee/poopee-server/issues/41 is implemented
      // setSearchRegion({ latitude, longitude, latitudeDelta, longitudeDelta });
    }
  };

  // todo
  const onApplyFilters = (updatedFilters: Filters) => {
    setFilters(updatedFilters); // * update filters state
    toggleFilterModal(); // * close filter modal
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
      if (isDeselecting) {
        // * deselecting
        updatedFilters[filterCategory] = prevFilters[filterCategory].filter((el) => el !== selectedButton);
      } else {
        // * selecting
        // * can choose multiple
        // const updatedFilterCategory = [...prevFilters[filterCategory], selectedButton];
        // updatedFilters[filterCategory] = updatedFilterCategory;
        // * can choose one only
        updatedFilters[filterCategory] = [selectedButton];
      }
      return updatedFilters;
    });
  };

  const onPressTryAgain = () => {
    setErrorMessage('');
    getPlaces();
  };

  const onPullToRefresh = () => {
    // console.log('SEARCH SCREEN onPullToRefresh', refreshing);
    setRefreshing(true);
    const { day, time } = getCurrentTime('search2');
    // setCurrentTime({ day, time });
    // console.log('1');
    refetch().then(() => {
      // console.log('1.5');
      setCurrentTime({ day, time });
      setRefreshing(false);
    });
  };

  return (
    <View style={styles.screen_wrapper}>
      {loading && <ActivityIndicator pointerEvents={'none'} style={styles.loading_indicator} />}
      {hasError && (
        // {error && (
        <>
          <View pointerEvents={'none'} style={styles.error_text_wrapper}>
            <Heading text={t('search_screen.error_loading')} style={styles.error_text} />
          </View>
          <Button
            text={t('common.try_again')}
            isFloating
            onPress={onPressTryAgain}
            buttonStyle={styles.try_again_button}
          />
        </>
      )}

      <MapContent
        // places={data.getPlacesNearby} // ! shouldn't use this logic
        places={places}
        // places={
        //   showOpenPlacesOnly
        //     ? places.filter((place) => {
        //         const openStatus = getOpenStatus(place.openingHours);
        //         console.log('MapContent openStatus:', openStatus);
        //         return openStatus === 'open' || openStatus === 'closes_soon';
        //       })
        //     : places
        // }
        userCoordinates={userCoordinates}
        cardType={'search_map'}
        isAnimatingToUserCoordinates={isAnimatingToUserCoordinates}
        isVisible={isMapTab}
        currentTime={currentTime}
        getUserCoordinates={getUserCoordinatesAndSetSearchRegion}
        onPressPlaceCard={onPressPlaceCard}
        onRegionChangeComplete={onRegionChangeComplete}
        // ! delete latitudeDelta and longitudeDelta
        // latitudeDelta={currentLatitudeDelta}
        latitudeDelta={searchRegion?.latitudeDelta}
        // longitudeDelta={searchRegion?.longitudeDelta}
      />
      <ListContent
        // places={data.getPlacesNearby} // ! shouldn't use this logic
        places={places}
        userCoordinates={userCoordinates}
        cardType={'search_list'}
        isVisible={!isMapTab}
        refreshing={refreshing}
        loading={loading}
        // todo: refactor
        // loading={loading || !noResults} // * added '!noResults' state because 'loading' is initially false (for a split second)
        hasError={hasError}
        currentTime={currentTime}
        ListHeaderComponent={
          places.length
            ? () => (
                <View style={styles.list_header_wrapper}>
                  <Text type={'label'}>{places.length} places</Text>
                </View>
              )
            : null
        }
        onPressPlaceCard={onPressPlaceCard}
        onRefresh={onPullToRefresh}
        // onEndReached={fetchPlaces}
      />

      <IconButton
        icon={isMapTab ? 'list' : 'map'}
        isFloating
        onPress={toggleCurrentTab}
        // buttonStyle={styles.button}
        pressableStyle={styles.tab_button_pressable}
      />
      <IconButton
        icon="filter"
        // theme={noFilters ? 'primary' : 'secondary'}
        isFloating
        onPress={toggleFilterModal}
        // buttonStyle={styles.button}
        pressableStyle={styles.filter_button_pressable}
      />

      {showFilterModal && (
        <FilterModal
          initialFilters={filters}
          isVisible={showFilterModal}
          onApply={onApplyFilters}
          onClose={toggleFilterModal}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },

  loading_indicator: {
    position: 'absolute',
    top: 16, // 24
    right: 16,
    zIndex: 1,
  },

  error_text_wrapper: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  error_text: {
    flex: 0,
    color: fontColors.RED,
  },
  try_again_button: {
    position: 'absolute',
    bottom: 24,
    left: '50%',
    transform: [{ translateX: -48.5 }], // width is 97
    zIndex: 1,
  },

  list_header_wrapper: {
    alignItems: 'center',
    marginBottom: 24,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  // button: {
  // backgroundColor: colors.WHITE,
  // backgroundColor: colors.BACKGROUND,
  // },
  tab_button_pressable: {
    position: 'absolute',
    bottom: 24,
    right: 8,
  },
  filter_button_pressable: {
    position: 'absolute',
    bottom: 96,
    right: 8,
  },
});

export default SearchScreen;
