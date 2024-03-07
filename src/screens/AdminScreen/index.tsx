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
  // const [adminCoordinates, setAdminCoordinates] = useState<Coordinates | null>(null); // { latitude: 40.735927, longitude: -73.990302 }
  const [adminCoordinates, setAdminCoordinates] = useState<Coordinates | null>({ latitude: 0, longitude: 0 }); // ! temp
  const [places, setPlaces] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isAnimatingToAdminCoordinates, setIsAnimatingToAdminCoordinates] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState<CurrentTime>({ day: null, time: null });
  // console.log('AdminScreen currentTime:', JSON.stringify(currentTime, null, 2));

  const appStateRef = useRef(AppState.currentState);

  const hasError: boolean = errorMessage.length > 0;

  // console.log(
  //   '📨1️⃣ AdminScreen:',
  //   'adminCoords',
  //   JSON.stringify(adminCoordinates, null, 2),
  //   'isAnimating',
  //   isAnimatingToAdminCoordinates,
  // );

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
      // reviewStates: ['pending', 'approved'], // todo: UNCOMMENT WHEN READY
      // publishStates: ['pending', 'published'], // todo: UNCOMMENT WHEN READY
      limit: 200,
      offset: 0,
    },
    fetchPolicy: 'no-cache', // ! temp
    notifyOnNetworkStatusChange: true,
    onCompleted: () => {
      // console.log('⭐️ GET_PLACES_NEARBY_FOR_ADMIN onCompleted', JSON.stringify(data, null, 2));
      const FETCH_END_TIME = new Date();
      const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
      // console.log(
      //   'GET_PLACES_NEARBY_FOR_ADMIN *********',
      //   FETCH_SECONDS,
      //   'SECONDS *********',
      //   data.getPlacesNearby.length + ' places',
      // );
      setPlaces(data.getPlacesNearby);
    },
    onError: () => {
      // console.log('AdminScreen onError', error);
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
    // console.log('AdminScreen error message-related useEffect:');
    if (errorMessage) {
      Alert.alert(errorMessage);
    }
  }, [errorMessage]);

  // * headerRight IconButton
  useEffect(() => {
    navigation.setOptions({
      // headerTitleContainerStyle: { borderColor: 'red', borderWidth: 5 },
      // header: () => (
      //   <ScrollView
      //     horizontal
      //     showsHorizontalScrollIndicator={false}
      //     contentContainerStyle={styles.horizontal_scrollable_common_filter_buttons_content_wrapper}
      //     style={styles.horizontal_scrollable_common_filter_buttons_wrapper}
      //   >
      //     <Button
      //       text={'Pending'}
      //       buttonSizeType={'small'}
      //       // theme={initialFilters.restroomFeatures.includes('accessible') ? 'secondary' : 'white'}
      //       isFloating
      //       // onPress={() => onApplyFilter('restroomFeatures', 'accessible')}
      //       buttonStyle={styles.common_filter_button}
      //     />
      //   </ScrollView>
      // ),
      headerRight: () => (
        <IconButton
          icon={currentTab === 'map' ? 'list' : 'map'}
          buttonType={'text'}
          theme={'secondary'}
          onPress={toggleCurrentTab}
          // buttonStyle={{ marginRight: 4, marginBottom: 8 }}
        />
      ),
    });
  }, [navigation, currentTab]);

  // * Location permission on mount
  useEffect(() => {
    // console.log('📨 AdminScreen MOUNT: call onLoadScreen');
    onLoadScreen();
    // return () => console.log('📨 AdminScreen UNMOUNT');
  }, []);

  // * AppState change event listener on mount
  useEffect(() => {
    // console.log('📨 AdminScreen AppState-related useEffect MOUNT');
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        // console.log('🚩📨🚩 App has come to the foreground! 🚩📨🚩');
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      // console.log('📨 AdminScreen AppState useEffect UNMOUNT');
      subscription.remove();
    };
  }, []);

  const getAdminCoordinates = async () => {
    const result = await getUserCoordinates();
    // console.log('⭐️⭐️⭐️ getAdminCoordinates result:', JSON.stringify(result, null, 2));
    if (typeof result !== 'string') {
      // console.log('🔥🔥🔥 getAdminCoordinates update states:');
      setAdminCoordinates(result);
      setIsAnimatingToAdminCoordinates(true);
    } else {
      // console.log('🔥🔥🔥❌❌❌ getAdminCoordinates error:', result);
      setErrorMessage(`AdminScreen getAdminCoordinates error: ${result}`);
    }
  };

  const watchId = useRef<number | null>(null);

  const onLoadScreen = async () => {
    try {
      // console.log('📨🔥 AdminScreen onLoadScreen LINE_1:');
      const hasPermission = await getPermissions('location');
      // console.log('📨🔥 AdminScreen onLoadScreen: hasPermission', hasPermission);
      if (hasPermission) {
        await getAdminCoordinates();
      } else {
        setAdminCoordinates(null);
      }
    } catch (err) {
      // console.log('AdminScreen onLoadScreen error:', err);
      setErrorMessage(`AdminScreen onLoadScreen error: ${err}`);
    }
  };

  const onReturnFromBackground = async () => {
    try {
      // console.log('📨💦 AdminScreen onReturnFromBackground LINE_1:');
      const hasPermission = await getPermissions('location');
      // console.log('📨💦 AdminScreen onReturnFromBackground: hasPermission', hasPermission);
      setIsAnimatingToAdminCoordinates(false); // * setIsAnimatingToAdminCoordinates might have to be called before setAdminCoordinates (to prevent animateToRegion when granted -> go to background -> change to blocked -> back to foreground)
      if (hasPermission) {
        const result = await getUserCoordinates();
        // console.log('⭐️⭐️⭐️ onReturnFromBackground result:', JSON.stringify(result, null, 2));
        if (typeof result !== 'string') {
          // console.log('🔥🔥🔥 onReturnFromBackground update states:');
          setAdminCoordinates({ latitude: result.latitude, longitude: result.longitude });
          // setErrorMessage('');
        } else {
          // console.log('🔥🔥🔥❌❌❌ onReturnFromBackground error:', result);
          setErrorMessage(`AdminScreen onReturnFromBackground error 1: ${result}`);
        }
      } else {
        setAdminCoordinates(null);
      }
    } catch (err) {
      setErrorMessage(`AdminScreen onReturnFromBackground error 2: ${err}`);
      // console.log('SearchScreen onReturnFromBackground error:', err);
    }
  };

  // * TAB
  const toggleCurrentTab = () => setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  // * PLACE CARD
  const goToPendingPlaceDetailsScreen = (place: any) => {
    // ! delete + rename this function
    // navigation.navigate(routes.PENDING_PLACE_DETAILS, { placeBasicInfo: place });
    navigation.navigate(routes.PLACE_DEETS, { placeBasicInfo: place, isAdmin: true });
    // navigation.navigate(routes.PLACE_DETAILS, { placeBasicInfo: place, isAdmin: true });
  };
  const onPressPlaceCard = (place: any) => goToPendingPlaceDetailsScreen(place);

  const onPullToRefresh = () => {
    // console.log('ADMIN SCREEN onPullToRefresh', refreshing);
    setRefreshing(true);
    const { day, time } = getCurrentTime('admin3');
    // console.log('1');
    refetch().then(() => {
      // console.log('1.5');
      setCurrentTime({ day, time });
      setRefreshing(false);
    });
  };

  const onPressTryAgain = () => {
    setErrorMessage('');
    refetch();
  };

  // console.log('networkStatus:', networkStatus, networkStatus === NetworkStatus.refetch);
  // if (networkStatus === NetworkStatus.refetch) return <Text>Refetching!</Text>;
  // if (loading) return null;
  // if (error) return `Error! ${error}`;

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
        // places={data.getPlacesNearby}
        places={places}
        userCoordinates={adminCoordinates}
        cardType={'admin_map'}
        isAnimatingToUserCoordinates={isAnimatingToAdminCoordinates}
        isVisible={currentTab === 'map'}
        isAdmin
        currentTime={currentTime}
        getUserCoordinates={getAdminCoordinates}
        onPressPlaceCard={onPressPlaceCard}
        // * no need for onRegionChangeComplete
      />
      <ListContent
        // places={data.getPlacesNearby}
        places={places}
        userCoordinates={adminCoordinates}
        cardType={'admin_list'}
        isVisible={currentTab === 'list'}
        refreshing={refreshing}
        loading={loading} // ! not needed
        hasError={hasError} // ! not needed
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
    // backgroundColor: colors.BACKGROUND,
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
    // borderColor: 'red',
    // borderWidth: 5,
    // backgroundColor: 'black',
    // opacity: 0.5,
  },
  loading_indicator: {
    // borderColor: 'blue',
    // borderWidth: 5,
  },

  try_again_button_wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // zIndex: 1,
  },

  list_header_wrapper: {
    alignItems: 'center',
    marginBottom: 24,
  },
});

export default AdminScreen;
