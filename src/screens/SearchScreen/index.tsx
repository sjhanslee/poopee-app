import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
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
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import { Coordinates } from '@types';

// * MAIN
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
  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [places, setPlaces] = useState([]);
  const [formPlaceType, setFormPlaceType] = useState<'public_restroom' | 'place' | ''>('');
  const [showFormModal, setShowFormModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  // const [userCoordinates, setUserCoordinates] = useState<Coordinates | { latitude: null; longitude: null }>({
  const [userCoordinates, setUserCoordinates] = useState<Coordinates>({
    latitude: 0,
    longitude: 0,
  });
  console.log('SearchScreen userCoordinates:', JSON.stringify(userCoordinates, null, 2));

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
      console.log('onCompleted length:', JSON.stringify(data.getPlacesWithin.length, null, 2));
      setPlaces(data.getPlacesWithin); // ! temporarily commented out
    },
    onError: () => {
      console.log('onError', error);
    },
  });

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
    getLocationPermissions();
    // getUserCoordinates(); // ! temp
  }, []);

  const alertUserToAllowLocation = () => {
    Alert.alert('이 앱은 위치 권한 허용이 필요합니다.', '앱 설정 화면을 열어서 항상 허용으로 바꿔주세요.', [
      {
        text: '네',
        // 여기서는 설정을 이용하지만, url 의 스킴을 이용해서 다른 앱으로 이동하는 것도 가능하다.
        // ex) tel://01000000000 혹은 sms://01000000000
        //  onPress: () => Linking.openSettings(),
        onPress: () => openSettings(),
      },
      {
        text: '아니오',
        onPress: () => console.log('No Pressed'),
        style: 'cancel',
      },
    ]);
  };

  // todo: extract permission logic in hooks file
  // openSettings
  // PERMISSIONS.IOS.CAMERA;
  // PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;
  // PERMISSIONS.IOS.PHOTO_LIBRARY;
  // PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  // PERMISSIONS.ANDROID.CAMERA;
  // PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
  // permission: 'ios.permission.LOCATION_WHEN_IN_USE' | 'android.permission.ACCESS_FINE_LOCATION',
  const checkLocationPermission = async (permission) => {
    try {
      console.log('🤥 checkLocationPermission permission:', permission);
      const result = await check(permission);
      console.log('✅ checkLocationPermission result:', result);
      return result;
    } catch (err) {
      Alert.alert('checkLocationPermission error', err.message);
      console.warn('❌ checkLocationPermission error:', JSON.stringify(err, null, 2));
    }
  };

  const requestLocationPermission = async (permission) => {
    try {
      console.log('🤥 requestLocationPermission permission:', permission);
      const result = await request(permission);
      console.log('✅ requestLocationPermission result:', result);
      return result;
    } catch (err) {
      Alert.alert('requestLocationPermission error', err.message);
      console.warn('❌ requestLocationPermission error:', JSON.stringify(err, null, 2));
    }
  };

  const getLocationPermissions = async () => {
    console.log('🏁 getLocationPermissions:');
    try {
      // * if device is neither iOS or Android, return
      if (!isIos && !isAndroid) {
        console.log('❌ getLocationPermissions IS NEITHER IOS OR ANDROID, RETURN ❌');
        return;
      }
      // ! naming
      const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      // * CHECK
      const checkResult = await checkLocationPermission(permission);
      console.log('👀 getLocationPermissions checkResult:', checkResult);

      switch (checkResult) {
        case RESULTS.UNAVAILABLE:
          Alert.alert('1️⃣ This feature is not available (on this device / in this context). RETURN');
          return;
        case RESULTS.BLOCKED: // * iOS only // ✅ opening app again after having denied request
          Alert.alert('2️⃣ The permission is denied and not requestable anymore. RETURN');
          return;
        case RESULTS.LIMITED: // * iOS only
          Alert.alert('3️⃣ The permission is limited: some actions are possible. RETURN');
          return;
        case RESULTS.GRANTED: // ✅ opening app again after having accepted request
          Alert.alert('4️⃣ The permission is already granted. RETURN');
          getUserCoordinates();
          // todo: add checkLocationAccuracy or requestLocationAccuracy
          return;
        // * CAN REQUEST
        case RESULTS.DENIED: // ✅ opening app for the first time
          console.log('5️⃣ The permission has not been requested / is denied but requestable');
          break;
        default: // do nothing
          break;
      }

      // * REQUEST
      const requestResult = await requestLocationPermission(permission);
      console.log('👀 getLocationPermissions requestResult:', requestResult);
      if (requestResult === RESULTS.BLOCKED) {
        console.log('6️⃣ The user did not accept the request. RETURN'); // ✅ denied request
        alertUserToAllowLocation(); // * alert user that they need to allow location permission so go to settings
        return;
      }
      // * Android only
      if (requestResult === RESULTS.DENIED) {
        Alert.alert('8️⃣ Not sure if this will even show lol'); // ! delete if unnecessary (added for Android potentially)
      }
      if (requestResult === RESULTS.GRANTED) {
        Alert.alert('7️⃣ PERMISSION GRANTED 🎉🎉🎉'); // ✅ accepted request
        // * add logic here
        getUserCoordinates();
        console.log('🏁 getLocationPermissions FINISH');
        // todo: add checkLocationAccuracy or requestLocationAccuracy
      }
    } catch (err) {
      Alert.alert('getLocationPermissions error', err.message);
      console.warn('❌ getLocationPermissions error:', JSON.stringify(err, null, 2));
    }
  };

  const getUserCoordinates = () => {
    try {
      Geolocation.getCurrentPosition(
        (position) => {
          console.log('📍 Geolocation.getCurrentPosition position', JSON.stringify(position, null, 2));
          setUserCoordinates({ latitude: position.coords.latitude, longitude: position.coords.longitude });
        },
        (err) => {
          console.warn('❌ Geolocation.getCurrentPosition error:', JSON.stringify(err, null, 2));
        },
        {
          enableHighAccuracy: true,
          timeout: 15000, // ! temp value
          maximumAge: 5000, // ! temp value
        },
      );
    } catch (err) {
      console.warn('❌ getUserCoordinates error:', JSON.stringify(err, null, 2));
    }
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
      {loading && <ActivityIndicator style={styles.loading_indicator} />}
      {error && (
        <View pointerEvents={'none'} style={styles.error_text_wrapper}>
          <Heading text={'ERROR LOADING'} style={styles.error_text} />
        </View>
      )}

      <MapContent
        places={places}
        initialRegion={{ ...userCoordinates, latitudeDelta: 0.011902, longitudeDelta: 0.08368 }}
        // initialRegion={TEMP_INITIAL_REGION}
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
