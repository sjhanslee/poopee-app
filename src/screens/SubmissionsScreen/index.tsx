import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, AppState, StyleSheet, View } from 'react-native';
import { NetworkStatus, useQuery } from '@apollo/client';
import { Button, IconButton, Text } from '@atoms';
import { Screen } from '@organisms';
import { ListContent, MapContent } from '@templates';
import routes from '@routes';
import { Coordinates } from '@types';
import { GET_PENDING_PLACES } from '@gql';
import { isProduction } from '@constants';
import { getPermissions, getUserCoordinates } from '@utils';
import { useTranslation } from '@hooks';

// todo (after MVP): add Geolocation.watchPosition logic
// todo (after MVP): call getPendingPlaces again on pullToRefresh
// todo (after MVP): create template for SearchScreen/SubmissionsScreen common layout
// todo (after MVP): add isLoading prop to ListContent (for conditional rendering of ListEmptyComponent, ListHeaderComponent)

// const FETCH_START_TIME = new Date(); // ! only used for logging time taken to fetch data

interface SubmissionsScreenProps {
  navigation: any;
}

const SubmissionsScreen = ({ navigation }: SubmissionsScreenProps) => {
  const { t } = useTranslation();

  const [errorMessage, setErrorMessage] = useState('');
  const [adminCoordinates, setAdminCoordinates] = useState<Coordinates | null>(null); // { latitude: 40.735927, longitude: -73.990302 }
  const [isAnimatingToAdminCoordinates, setIsAnimatingToAdminCoordinates] = useState<boolean>(false);
  const [currentTab, setCurrentTab] = useState<'list' | 'map'>('list');
  // const [pendingPlaces, setPendingPlaces] = useState([]); // ! delete (after TestFlight)
  const [refreshing, setRefreshing] = useState(false);

  const appStateRef = useRef(AppState.currentState);

  const hasError: boolean = errorMessage.length > 0;

  // console.log(
  //   '📨1️⃣ SubmissionsScreen:',
  //   'adminCoords',
  //   JSON.stringify(adminCoordinates, null, 2),
  //   'isAnimating',
  //   isAnimatingToAdminCoordinates,
  // );

  // * fetching data
  // const [getPendingPlaces, { loading, error, data }] = useLazyQuery(GET_PENDING_PLACES, {
  //   onCompleted: () => {
  //     console.log(
  //       '⭐️ GET_PENDING_PLACES onCompleted',
  //       data.getPendingPlaces.length,
  //       // JSON.stringify(data, null, 2)
  //     );
  //     const FETCH_END_TIME = new Date();
  //     const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
  //     console.log('GET_PENDING_PLACES *********', FETCH_SECONDS, 'SECONDS *********');
  //     setPendingPlaces(data.getPendingPlaces);
  //   },
  //   onError: () => {
  //     console.log('⭐️ GET_PENDING_PLACES onError', error);
  //   },
  // });
  const { loading, error, data, refetch, networkStatus } = useQuery(GET_PENDING_PLACES, {
    // fetchPolicy: 'no-cache',
    notifyOnNetworkStatusChange: true,
    onCompleted: () => {
      // console.log('⭐️ GET_PENDING_PLACES onCompleted', JSON.stringify(data, null, 2));
      // const FETCH_END_TIME = new Date();
      // const FETCH_SECONDS = (FETCH_END_TIME.getTime() - FETCH_START_TIME.getTime()) / 1000;
      // console.log(
      //   'GET_PENDING_PLACES *********',
      //   FETCH_SECONDS,
      //   'SECONDS *********',
      //   data.getPendingPlaces.length + ' places',
      // );
      // setPendingPlaces(data.getPendingPlaces); // ! delete (after TestFlight)
    },
    onError: () => {
      // console.log('SubmissionsScreen onError', error);
      if (error?.message) {
        setErrorMessage(
          isProduction
            ? t('common.error_alert_message')
            : `SubmissionsScreen GET_PENDING_PLACES onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
        );
      }
    },
  });

  useEffect(() => {
    // console.log('SubmissionsScreen error message-related useEffect:');
    if (errorMessage) {
      Alert.alert(errorMessage);
    }
  }, [errorMessage]);

  // * headerRight IconButton
  useEffect(() => {
    navigation.setOptions({
      // headerTitleContainerStyle: { borderColor: 'red', borderWidth: 5 },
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

  // * Location permission + getPendingPlaces on mount
  useEffect(() => {
    // console.log('📨 SubmissionsScreen MOUNT: call onLoadScreen');
    onLoadScreen();
    // console.log('🌏🌏🌏 onLoadScreen getPendingPlaces 🌏🌏🌏');
    // getPendingPlaces();
    // return () => console.log('📨 SubmissionsScreen UNMOUNT');
  }, []);

  // * AppState change event listener on mount
  useEffect(() => {
    // console.log('📨 SubmissionsScreen AppState-related useEffect MOUNT');
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (appStateRef.current === 'background' && nextAppState === 'active') {
        // console.log('🚩📨🚩 App has come to the foreground! 🚩📨🚩');
        onReturnFromBackground();
      }
      appStateRef.current = nextAppState;
    });
    return () => {
      // console.log('📨 SubmissionsScreen AppState useEffect UNMOUNT');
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
      setErrorMessage(`SubmissionsScreen getAdminCoordinates error: ${result}`);
    }
  };

  const watchId = useRef<number | null>(null);

  const onLoadScreen = async () => {
    try {
      // console.log('📨🔥 SubmissionsScreen onLoadScreen LINE_1:');
      const hasPermission = await getPermissions('location');
      // console.log('📨🔥 SubmissionsScreen onLoadScreen: hasPermission', hasPermission);
      if (hasPermission) {
        await getAdminCoordinates();
      } else {
        setAdminCoordinates(null);
      }
      // console.log('🌏🌏🌏 onLoadScreen getPendingPlaces 🌏🌏🌏');
      // getPendingPlaces();
    } catch (err) {
      // console.log('SubmissionsScreen onLoadScreen error:', err);
      setErrorMessage(`SubmissionsScreen onLoadScreen error: ${err}`);
    }
  };

  const onReturnFromBackground = async () => {
    try {
      // console.log('📨💦 SubmissionsScreen onReturnFromBackground LINE_1:');
      const hasPermission = await getPermissions('location');
      // console.log('📨💦 SubmissionsScreen onReturnFromBackground: hasPermission', hasPermission);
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
          setErrorMessage(`SubmissionsScreen onReturnFromBackground error 1: ${result}`);
        }
      } else {
        setAdminCoordinates(null);
      }
    } catch (err) {
      setErrorMessage(`SubmissionsScreen onReturnFromBackground error 2: ${err}`);
      // console.log('SearchScreen onReturnFromBackground error:', err);
    }
  };

  // * TAB
  const toggleCurrentTab = () => setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  // * PLACE CARD
  const goToPendingPlaceDetailsScreen = (place: any) => {
    navigation.navigate(routes.PENDING_PLACE_DETAILS, { placeBasicInfo: place });
  };
  const onPressPlaceCard = (place: any) => goToPendingPlaceDetailsScreen(place);

  const onPullToRefresh = () => {
    // console.log('SUBMISSIONS SCREEN onPullToRefresh', refreshing);
    setRefreshing(true);
    // console.log('1');
    refetch().then(() => {
      // console.log('1.5');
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
    <Screen style={styles.screen_wrapper}>
      {networkStatus === NetworkStatus.refetch && <Text>Refetching!</Text>}
      {loading && (
        <View pointerEvents={'none'} style={styles.loading_indicator_wrapper}>
          <ActivityIndicator style={styles.loading_indicator} />
        </View>
      )}
      {error && (
        <View style={styles.try_again_button_wrapper}>
          <Button text={t('search_screen.try_again')} isFloating onPress={onPressTryAgain} />
        </View>
      )}

      {data && (
        <>
          <ListContent
            places={data.getPendingPlaces}
            userCoordinates={adminCoordinates}
            cardType={'submissions_list'}
            isVisible={currentTab === 'list'}
            refreshing={refreshing}
            loading={loading} // ! not needed
            hasError={hasError} // ! not needed
            ListHeaderComponent={() => (
              <View style={styles.list_header_wrapper}>
                <Text type={'label'}>{data.getPendingPlaces.length} pending submissions</Text>
              </View>
            )}
            onPressPlaceCard={onPressPlaceCard}
            onRefresh={onPullToRefresh}
          />
          <MapContent
            places={data.getPendingPlaces}
            userCoordinates={adminCoordinates}
            cardType={'submissions_map'}
            isAnimatingToUserCoordinates={isAnimatingToAdminCoordinates}
            isVisible={currentTab === 'map'}
            getUserCoordinates={getAdminCoordinates}
            onPressPlaceCard={onPressPlaceCard}
            // * no need for onRegionChangeComplete
          />
        </>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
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

export default SubmissionsScreen;
