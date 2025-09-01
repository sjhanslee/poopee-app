import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, AppState, StyleSheet, View } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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

interface SearchScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
}

const SearchScreen = ({ navigation }: SearchScreenProps) => {
  // * ⭐️CUSTOM HOOKS
  const [showFilterModal, toggleFilterModal] = useToggle();
  const { t } = useTranslation();
  const { top: topInset } = useSafeAreaInsets();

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
  const [places, setPlaces] = useState([]); // todo: find out if I can get rid of this state (and just use data.getPlacesNearby)
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null); // todo: change initial value to null instead of ''
  const [showOpenPlacesOnly, setShowOpenPlacesOnly] = useState<boolean>(false);
  const [showFreePlacesOnly, setShowFreePlacesOnly] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isAnimatingToUserCoordinates, setIsAnimatingToUserCoordinates] = useState<boolean>(false); // todo: find out if I can get rid of this state
  const [noResults, setNoResults] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<CurrentTime>({ day: null, time: null });

  // todo (after MVP): solve aspect ratio-related issue

  // * ⭐️REFS
  const appStateRef = useRef(AppState.currentState);

  // * ⭐️VARIABLES
  const isMapTab: boolean = currentTab === 'map';
  const hasError: boolean = errorMessage.length > 0;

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
      limit: 200,
    },
    fetchPolicy: 'no-cache', // ! temp
    onCompleted: () => {
      if (data.getPlacesNearby.length === 0) {
        setNoResults(true);
        setPlaces([]); // ! not sure if necessary
        return;
      }
      setPlaces(data.getPlacesNearby);
    },
    onError: () => {
      if (error?.message) {
        setErrorMessage(
          isProduction
            ? t('common.error_alert_message')
            : `SearchScreen GET_PLACES_NEARBY onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
        );
      }
    },
  });

  useEffect(() => {
    if (data?.getPlacesNearby === undefined) return;
    if (showOpenPlacesOnly && showFreePlacesOnly) {
      const newPlaces = data.getPlacesNearby.filter((place) => {
        const { openingHours, isFree } = place;
        const openStatus = getOpenStatus(openingHours);
        return (openStatus === 'open' || openStatus === 'closes_soon') && isFree;
      });
      setPlaces(newPlaces);
    } else if (showOpenPlacesOnly) {
      const newPlaces = data.getPlacesNearby.filter((place) => {
        const openStatus = getOpenStatus(place.openingHours);
        return openStatus === 'open' || openStatus === 'closes_soon';
      });
      setPlaces(newPlaces);
    } else if (showFreePlacesOnly) {
      const newPlaces = data.getPlacesNearby.filter((place) => {
        return place.isFree;
      });
      setPlaces(newPlaces);
    } else {
      setPlaces(data.getPlacesNearby);
    }
  }, [showOpenPlacesOnly, showFreePlacesOnly]);

  // * get current time
  useEffect(() => {
    const { day, time } = getCurrentTime('search1');
    setCurrentTime({ day, time });
  }, []);

  // * fetch-related useEffect
  useEffect(() => {
    if (searchRegion) {
      getPlaces();
    }
  }, [searchRegion?.latitude, searchRegion?.longitude, searchRegion?.longitudeDelta, filters]);

  // * error message-related useEffect
  useEffect(() => {
    if (errorMessage) {
      Alert.alert(errorMessage);
    }
  }, [errorMessage]);

  // * Header-related useEffect
  useEffect(() => {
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
          updateSelectedPlaceId={updateSelectedPlaceId}
        />
      ),
    });
  }, [navigation, filters, isMapTab, showOpenPlacesOnly, showFreePlacesOnly, toggleFilterModal]);

  const updateSelectedPlaceId = (id: string | null) => {
    setSelectedPlaceId(id);
  };

  const toggleOpenPlacesOnlyState = () => {
    setShowOpenPlacesOnly((prevState) => !prevState);
  };

  const toggleFreePlacesOnlyState = () => {
    setShowFreePlacesOnly((prevState) => !prevState);
  };

  // * Location permission on mount
  useEffect(() => {
    onLoadScreen();
  }, []);

  // * AppState change event listener on mount
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      subscription.remove();
    };
  }, []);

  const getUserCoordinatesAndSetSearchRegion = useCallback(async () => {
    const result = await getUserCoordinates();
    if (typeof result !== 'string') {
      setUserCoordinates(result);
      setIsAnimatingToUserCoordinates(true);
    } else {
      setErrorMessage(`getUserCoordinatesAndSetSearchRegion -> getUserCoordinates error: ${result}`);
    }
  }, []);

  const onLoadScreen = async () => {
    try {
      const hasPermission = await getPermissions('location');
      if (hasPermission) {
        getUserCoordinatesAndSetSearchRegion();
      } else {
        setUserCoordinates(null);
        setSearchRegion({
          latitude: 41.4515,
          longitude: -76.695203,
          latitudeDelta: 11.606013,
          longitudeDelta: 8.635193,
        });
      }
    } catch (err) {
      setErrorMessage(`onLoadScreen -> getPermissions error: ${err}`);
    }
  };

  const onReturnFromBackground = async () => {
    try {
      const hasPermission = await getPermissions('location');
      setIsAnimatingToUserCoordinates(false); // * setIsAnimatingToUserCoordinates might have to be called before setUserCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        if (typeof result !== 'string') {
          setUserCoordinates({ latitude: result.latitude, longitude: result.longitude });
        } else {
          setErrorMessage(`onReturnFromBackground -> getUserCoordinates error: ${result}`);
        }
      } else {
        setUserCoordinates(null);
      }
    } catch (err) {
      setErrorMessage(`onReturnFromBackground -> getPermissions error: ${err}`);
    }
  };

  // * TAB
  const toggleCurrentTab = () => setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  // * PLACE CARD
  const goToPlaceDetailsScreen = (place: any) =>
    navigation.navigate(routes.PLACE_DEETS, { placeBasicInfo: place, isAdmin: false });
  const onPressPlaceCard = useCallback((place: any) => {
    goToPlaceDetailsScreen(place);
  }, []);

  // todo: change isDifferentRegion logic (choose between 6 or 7 decimals. only compare either latitudeDelta or longitudeDelta (whichever is larger/being used?)) -> currently being rendered an extra time
  const onRegionChangeComplete = useCallback(
    (region, details) => {
      const latitude = roundDecimalNumber(region.latitude);
      const longitude = roundDecimalNumber(region.longitude);
      const latitudeDelta = roundDecimalNumber(region.latitudeDelta);
      const longitudeDelta = roundDecimalNumber(region.longitudeDelta);

      if (searchRegion === null) {
        if (userCoordinates) {
          setSearchRegion({ ...userCoordinates, latitudeDelta, longitudeDelta });
        }
        return;
      }

      const isDifferentLatitude = latitude !== searchRegion?.latitude;
      const isDifferentLongitude = longitude !== searchRegion?.longitude;
      const latitudeDeltaDividedByHeight = latitudeDelta / (DEVICE_HEIGHT - 88);
      const longitudeDeltaDividedByWidth = longitudeDelta / DEVICE_WIDTH;
      const isUsingLongitudeDelta = longitudeDeltaDividedByWidth > latitudeDeltaDividedByHeight;
      const isDifferentDelta = isUsingLongitudeDelta
        ? longitudeDelta !== searchRegion?.longitudeDelta
        : latitudeDelta !== searchRegion?.latitudeDelta;
      const isDifferentRegion = isDifferentLatitude || isDifferentLongitude || isDifferentDelta;

      if (isDifferentDelta) {
        setSearchRegion((prevRegion) => ({ ...prevRegion, latitudeDelta, longitudeDelta })); // need to use this because when user zooms in or out, and then presses the current location button, and then presses on a marker on the lower half of the map, the animation to the selected marker isn't accurate because longitudeDelta isn't updated
      }
      // if (isDifferentRegion) {}
    },
    [searchRegion, userCoordinates],
  );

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
      if (isDeselecting) {
        // * deselecting
        updatedFilters[filterCategory] = prevFilters[filterCategory].filter((el) => el !== selectedButton);
      } else {
        // * selecting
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

  const onPullToRefresh = useCallback(() => {
    setRefreshing(true);
    const { day, time } = getCurrentTime('search2');
    refetch().then(() => {
      setCurrentTime({ day, time });
      setRefreshing(false);
    });
  }, []);

  return (
    <View style={styles.screen_wrapper}>
      {loading && (
        <ActivityIndicator
          pointerEvents={'none'}
          style={[styles.loading_indicator, { top: isMapTab ? topInset + 14 : 24 }]}
        />
      )}
      {hasError && (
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
        places={places}
        userCoordinates={userCoordinates}
        isAnimatingToUserCoordinates={isAnimatingToUserCoordinates}
        isVisible={isMapTab}
        currentTime={currentTime}
        getUserCoordinates={getUserCoordinatesAndSetSearchRegion}
        onPressPlaceCard={onPressPlaceCard}
        onRegionChangeComplete={onRegionChangeComplete}
        latitudeDelta={searchRegion?.latitudeDelta}
        selectedPlaceId={selectedPlaceId}
        updateSelectedPlaceId={updateSelectedPlaceId}
      />
      <ListContent
        places={places}
        userCoordinates={userCoordinates}
        isVisible={!isMapTab}
        refreshing={refreshing}
        loading={loading}
        hasError={hasError}
        currentTime={currentTime}
        onPressPlaceCard={onPressPlaceCard}
        onRefresh={onPullToRefresh}
      />

      {isMapTab && (
        <IconButton
          icon="filter"
          isFloating
          hitSlop={{ top: 12, right: 8, bottom: 12, left: 12 }}
          onPress={toggleFilterModal}
          pressableStyle={styles.filter_button_pressable}
        />
      )}
      <IconButton
        icon={isMapTab ? 'list' : 'map'}
        isFloating
        hitSlop={{ top: 12, right: 8, bottom: 12, left: 12 }}
        onPress={toggleCurrentTab}
        pressableStyle={styles.tab_button_pressable}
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

  filter_button_pressable: {
    position: 'absolute',
    bottom: 96,
    right: 8,
  },
  tab_button_pressable: {
    position: 'absolute',
    bottom: 24,
    right: 8,
  },
});

export default SearchScreen;
