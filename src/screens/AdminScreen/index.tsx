import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, AppState, StyleSheet, View } from 'react-native';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { NetworkStatus, useQuery } from '@apollo/client';
import { Button, IconButton, Text } from '@atoms';
import { ListContent, MapContent } from '@templates';
import routes from '@routes';
import { Coordinates, CurrentTime } from '@types';
import { GET_PLACES_NEARBY_FOR_ADMIN } from '@gql';
import { colors, isProduction } from '@constants';
import { getCurrentTime, getPermissions, getUserCoordinates } from '@utils';
import { useTranslation } from '@hooks';

// todo: change adminCoordinates to adminRegion
// todo (after MVP): add Geolocation.watchPosition logic
// todo (after MVP): call getPendingPlaces again on pullToRefresh
// todo (after MVP): create template for SearchScreen/AdminScreen common layout
// todo (after MVP): add isLoading prop to ListContent (for conditional rendering of ListEmptyComponent, ListHeaderComponent)

const FETCH_START_TIME = new Date(); // ! only used for logging time taken to fetch data

interface AdminScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

const AdminScreen = ({ navigation }: AdminScreenProps) => {
  const { t } = useTranslation();

  const [currentTab, setCurrentTab] = useState<'list' | 'map'>('map');
  const [adminCoordinates, setAdminCoordinates] = useState<Coordinates | null>({ latitude: 0, longitude: 0 }); // ! temp
  const [places, setPlaces] = useState([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isAnimatingToAdminCoordinates, setIsAnimatingToAdminCoordinates] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState<CurrentTime>({ day: null, time: null });

  const appStateRef = useRef(AppState.currentState);

  const hasError: boolean = errorMessage.length > 0;

  // * fetching data
  const { loading, error, data, refetch, networkStatus } = useQuery(GET_PLACES_NEARBY_FOR_ADMIN, {
    variables: {
      coordinates: { latitude: adminCoordinates?.latitude, longitude: adminCoordinates?.longitude },
      genders: [],
      restroomTypes: [],
      restroomFeatures: [],
      categories: [],
      reviewStates: [], // todo: UNCOMMENT WHEN READY
      publishStates: [], // todo: UNCOMMENT WHEN READY
      limit: 200,
      offset: 0,
    },
    fetchPolicy: 'no-cache', // ! temp
    notifyOnNetworkStatusChange: true,
    onCompleted: () => {
      const FETCH_END_TIME = new Date();
      const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
      setPlaces(data.getPlacesNearby);
    },
    onError: () => {
      if (error?.message) {
        setErrorMessage(
          isProduction
            ? t('common.error_alert_message')
            : `AdminScreen GET_PLACES_NEARBY_FOR_ADMIN onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
        );
      }
    },
  });

  // * get current time on mount
  useEffect(() => {
    const { day, time } = getCurrentTime('admin1');
    setCurrentTime({ day, time });
  }, []);

  // * alert admin with error message
  useEffect(() => {
    if (errorMessage) {
      Alert.alert(errorMessage);
    }
  }, [errorMessage]);

  // * headerRight IconButton
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon={currentTab === 'map' ? 'list' : 'map'}
          buttonType={'text'}
          theme={'secondary'}
          onPress={toggleCurrentTab}
        />
      ),
    });
  }, [navigation, currentTab]);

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

  const getAdminCoordinates = async () => {
    const result = await getUserCoordinates();
    if (typeof result !== 'string') {
      setAdminCoordinates(result);
      setIsAnimatingToAdminCoordinates(true);
    } else {
      setErrorMessage(`AdminScreen getAdminCoordinates error: ${result}`);
    }
  };

  const watchId = useRef<number | null>(null);

  const onLoadScreen = async () => {
    try {
      const hasPermission = await getPermissions('location');
      if (hasPermission) {
        await getAdminCoordinates();
      } else {
        setAdminCoordinates(null);
      }
    } catch (err) {
      setErrorMessage(`AdminScreen onLoadScreen error: ${err}`);
    }
  };

  const onReturnFromBackground = async () => {
    try {
      const hasPermission = await getPermissions('location');
      setIsAnimatingToAdminCoordinates(false); // * setIsAnimatingToAdminCoordinates might have to be called before setAdminCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        if (typeof result !== 'string') {
          setAdminCoordinates({ latitude: result.latitude, longitude: result.longitude });
        } else {
          setErrorMessage(`AdminScreen onReturnFromBackground error 1: ${result}`);
        }
      } else {
        setAdminCoordinates(null);
      }
    } catch (err) {
      setErrorMessage(`AdminScreen onReturnFromBackground error 2: ${err}`);
    }
  };

  const updateSelectedPlaceId = (id: string | null) => {
    setSelectedPlaceId(id);
  };

  // * TAB
  const toggleCurrentTab = () => setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  // * PLACE CARD
  const goToPendingPlaceDetailsScreen = (place: any) => {
    // ! delete + rename this function
    navigation.navigate(routes.PLACE_DEETS, { placeBasicInfo: place, isAdmin: true });
  };
  const onPressPlaceCard = (place: any) => goToPendingPlaceDetailsScreen(place);

  const onPullToRefresh = () => {
    setRefreshing(true);
    const { day, time } = getCurrentTime('admin3');
    refetch().then(() => {
      setCurrentTime({ day, time });
      setRefreshing(false);
    });
  };

  const onPressTryAgain = () => {
    setErrorMessage('');
    refetch();
  };

  return (
    <View style={styles.screen_wrapper}>
      {networkStatus === NetworkStatus.refetch && <Text>Refetching!</Text>}
      {loading && (
        <View pointerEvents={'none'} style={styles.loading_indicator_wrapper}>
          <ActivityIndicator style={styles.loading_indicator} />
        </View>
      )}
      {error && (
        <View style={styles.try_again_button_wrapper}>
          <Button text={t('common.try_again')} isFloating onPress={onPressTryAgain} />
        </View>
      )}

      <MapContent
        places={places}
        userCoordinates={adminCoordinates}
        isAnimatingToUserCoordinates={isAnimatingToAdminCoordinates}
        isVisible={currentTab === 'map'}
        isAdmin
        currentTime={currentTime}
        getUserCoordinates={getAdminCoordinates}
        onPressPlaceCard={onPressPlaceCard}
        // * no need for onRegionChangeComplete
        selectedPlaceId={selectedPlaceId}
        updateSelectedPlaceId={updateSelectedPlaceId}
      />
      <ListContent
        places={places}
        userCoordinates={adminCoordinates}
        isVisible={currentTab === 'list'}
        isAdmin
        refreshing={refreshing}
        loading={loading} // ! not needed
        hasError={hasError} // ! not needed
        currentTime={currentTime}
        onPressPlaceCard={onPressPlaceCard}
        onRefresh={onPullToRefresh}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    backgroundColor: colors.BACKGROUND,
  },

  horizontal_scrollable_common_filter_buttons_wrapper: {
    marginHorizontal: 8,
    borderColor: 'red',
    borderWidth: 1,
  },
  horizontal_scrollable_common_filter_buttons_content_wrapper: {
    alignItems: 'center',
    borderColor: 'green',
    borderWidth: 1,
  },
  common_filter_button: {
    marginHorizontal: 4,
    borderColor: 'blue',
    borderWidth: 1,
  },

  loading_indicator_wrapper: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  loading_indicator: {
  },

  try_again_button_wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  list_header_wrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
});

export default AdminScreen;
