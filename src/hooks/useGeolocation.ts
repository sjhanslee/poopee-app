import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import usePermissions from './usePermissions';
import { isAndroid, isIos } from '@constants';
import { roundDecimalNumber } from '@utils';
import { Coordinates } from '@types';

// TODO: (after MVP): work on hook

// interface useGeolocationProps {
//   hasLocationPermission: boolean;
// };

const useGeolocation = () => {
  // console.log('🌏1️⃣ useGeol LINE 1:');
  const { /*permissionStatus,*/ /*errorMessage: permissionErrorMessage,*/ /*getPermissions,*/ getPermissions2 } =
    usePermissions({ permissionType: 'location' });

  // const [isLoading, setIsLoading] = useState(false);
  // const [errorMessage, setErrorMessage] = useState('');
  // const [coordinates, setCoordinates] = useState({ latitude: 0, longitude: 0 });
  // const [coordinates, setCoordinates] = useState({ latitude: null, longitude: null });
  // const [coordinates, setCoordinates] = useState({
  //   latitude: 0, // Manhattan as initial coordinates
  //   longitude: 0,
  //   // latitude: 40.73616, // Manhattan as initial coordinates
  //   // longitude: -73.991504,
  // });

  // console.log(
  //   '🌏2️⃣ useGeol LINE 2',
  //   // 'permStatus:',
  //   // permissionStatus,
  //   // 'coordinates',
  //   // JSON.stringify(coordinates, null, 2),
  // );
  // console.log('🌏3️⃣ useGeol coordinates:', JSON.stringify(coordinates, null, 2));

  // useEffect(() => {
  //   console.log('🌏 useGeol MOUNT: call NOTHING');
  //   // console.log('🌏 useGeol MOUNT: call getGeol');
  //   // getGeolocation();
  //   // * MOUNT
  //   // const requestPermission = async () => {
  //   //   console.log('requestPermission:');
  //   //   try {
  //   //     if (!isIos && !isAndroid) {
  //   //       console.log('❌ requestPermission IS NEITHER IOS OR ANDROID, RETURN ❌');
  //   //       return;
  //   //     }
  //   //     const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  //   //     const checkResult = await check(permission);
  //   //     if (checkResult === RESULTS.GRANTED) {
  //   //       getGeolocation();
  //   //       return;
  //   //     }
  //   //     if (checkResult === RESULTS.DENIED) {
  //   //       const requestResult = await request(permission);
  //   //       if (requestResult === RESULTS.GRANTED) {
  //   //         getGeolocation();
  //   //       }
  //   //       if (requestResult === RESULTS.BLOCKED) {
  //   //         Alert.alert('이 앱은 위치 권한 허용이 필요합니다.', '앱 설정 화면을 열어서 항상 허용으로 바꿔주세요.', [
  //   //           {
  //   //             text: '네',
  //   //             // 여기서는 설정을 이용하지만, url 의 스킴을 이용해서 다른 앱으로 이동하는 것도 가능하다.
  //   //             // ex) tel://01000000000 혹은 sms://01000000000
  //   //             //  onPress: () => Linking.openSettings(),
  //   //             onPress: () => openSettings(),
  //   //           },
  //   //           {
  //   //             text: '아니오',
  //   //             onPress: () => console.log('No Pressed'),
  //   //             style: 'cancel',
  //   //           },
  //   //         ]);
  //   //       }
  //   //     }
  //   //   } catch (error) {
  //   //     console.warn('❌ useGeolocation requestPermission error:', JSON.stringify(error, null, 2));
  //   //   }
  //   // };

  //   // requestPermission();

  //   // Geolocation.getCurrentPosition(onSuccess, onError, {
  //   //   enableHighAccuracy: true,
  //   //   timeout: 15000, // ! temp value
  //   //   maximumAge: 5000, // ! temp value
  //   //   // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
  //   //   // ! We already have to location permission which is more important)
  //   // });

  //   // const watchId = Geolocation.watchPosition(onSuccess, onError, {
  //   //   enableHighAccuracy: true,
  //   // });

  //   // * UNMOUNT
  //   return () => {
  //     console.log('🌏 useGeol UNMOUNT');
  //     // Geolocation.clearWatch(watchId);
  //   };
  // }, []);

  const getUserCoordinates = async () => {
    // console.log('getUserCoordinates:');
    const START_TIME = new Date(); // ! temp
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          const { coords } = position;
          const latitude = roundDecimalNumber(coords.latitude);
          const longitude = roundDecimalNumber(coords.longitude);
          const END_TIME = new Date(); // ! temp
          const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000; // ! temp
          // console.log('getUserCoordinates ===========', SECONDS, 'SECONDS ==========='); // ! temp
          const coordinates: Coordinates = { latitude, longitude };
          // console.log('🌏 useGeol getUserCoordinates success, coordinates:', JSON.stringify(coordinates, null, 2));
          resolve(coordinates);
          // console.log('AFTER RESOLVE');
          // return roundedCoordinates;
        },
        (error) => {
          console.warn('🌏❌ useGeol getUserCoordinates error', error.message); // ✅ _ times
          // todo: add "try again" Alert if this shows up
          reject(new Error(error.message)); // todo: find out why this rejection doesn't seem to do anything
          // reject(error.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000, // ! temp value
          maximumAge: 20000, // ! temp value
        },
      );
    }).catch((error) => {
      console.warn('🌏❌🌏❌ useGeol getUserCoordinates error', error.message);
      return error.message; // * this catch statement was crucial to eliminate unhandled Promise rejection warning
    });
  };

  // const onSuccess = ({ coords }) => {
  //   const { latitude, longitude } = coords;
  //   console.log('🌏📍 useGeol onSuccess coords', JSON.stringify(coords, null, 2));
  //   setIsLoading(false);
  //   setErrorMessage('');
  //   setCoordinates({ latitude, longitude });
  // };
  // const onError = (error) => {
  //   console.warn('🌏❌ useGeol onError error:', JSON.stringify(error, null, 2));
  //   setIsLoading(false);
  //   setErrorMessage(error.message);
  // };
  // const getGeolocation = async () => {
  //   console.log('🌏 useGeol getGeol LINE 1 🏁 permStatus:', permissionStatus);
  //   const permissionResult = await getPermissions();
  //   console.log(
  //     '🌏🥶 useGeol getGeol LINE 2 AWAITED getPerm,-> permStatus:',
  //     permissionStatus,
  //     'permResult',
  //     permissionResult,
  //   );
  //   if (permissionResult === RESULTS.GRANTED) {
  //     // if (permissionStatus === RESULTS.GRANTED) {
  //     console.log('🌏 useGeol getGeol ⭐️⭐️⭐️ granted: GET CURRENT POSITION');
  //     Geolocation.getCurrentPosition(onSuccess, onError, {
  //       enableHighAccuracy: true,
  //       timeout: 15000, // ! temp value
  //       maximumAge: 5000, // ! temp value
  //       // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
  //       // ! We already have to location permission which is more important)
  //     });
  //   }
  // };
  // const getGeolocation = () => {
  //   console.log('🌏 useGeol getGeol LINE 1 🏁 permissionStatus:', permissionStatus);
  //   if (permissionStatus === RESULTS.GRANTED) {
  //     console.log('🌏 useGeol getGeol ⭐️⭐️⭐️ granted: GET CURRENT POSITION');
  //     Geolocation.getCurrentPosition(onSuccess, onError, {
  //       enableHighAccuracy: true,
  //       timeout: 15000, // ! temp value
  //       maximumAge: 5000, // ! temp value
  //       // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
  //       // ! We already have to location permission which is more important)
  //     });
  //   }
  // };

  return {
    // isLoading,
    // errorMessage,
    // coordinates,
    // getGeolocation,
  };
};

export default useGeolocation;

// import { useEffect, useState } from 'react';
// import { Alert } from 'react-native';
// import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
// import Geolocation from 'react-native-geolocation-service';
// import { isAndroid, isIos } from '@constants';

// // type useGeolocationProps = {
// //   hasLocationPermission: boolean;
// // };

// const useGeolocation = () => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState('');
//   // const [coordinates, setCoordinates] = useState({ latitude: 0, longitude: 0 });
//   // const [coordinates, setCoordinates] = useState({ latitude: null, longitude: null });
//   const [coordinates, setCoordinates] = useState({
//     latitude: 40.73616, // Manhattan as initial coordinates
//     longitude: -73.991504,
//   });

//   console.log('useGeolocation coordinates:', JSON.stringify(coordinates, null, 2));

//   useEffect(() => {
//     console.log('MOUNT useGeolocation');
//     // * MOUNT
//     const onSuccess = ({ coords }) => {
//       const { latitude, longitude } = coords;
//       console.log('📍useGeolocation onSuccess coords', JSON.stringify(coords, null, 2));
//       setIsLoading(false);
//       setErrorMessage('');
//       setCoordinates({ latitude, longitude });
//     };
//     const onError = (error) => {
//       console.warn('❌ useGeolocation onError error:', JSON.stringify(error, null, 2));
//       setIsLoading(false);
//       setErrorMessage(error.message);
//     };
//     const getGeolocation = () => {
//       console.log('getGeolocation:');
//       Geolocation.getCurrentPosition(onSuccess, onError, {
//         enableHighAccuracy: true,
//         timeout: 15000, // ! temp value
//         maximumAge: 5000, // ! temp value
//         // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
//         // ! We already have to location permission which is more important)
//       });
//     };
//     const requestPermission = async () => {
//       console.log('requestPermission:');
//       try {
//         if (!isIos && !isAndroid) {
//           console.log('❌ requestPermission IS NEITHER IOS OR ANDROID, RETURN ❌');
//           return;
//         }
//         const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
//         const checkResult = await check(permission);
//         if (checkResult === RESULTS.GRANTED) {
//           getGeolocation();
//           return;
//         }
//         if (checkResult === RESULTS.DENIED) {
//           const requestResult = await request(permission);
//           if (requestResult === RESULTS.GRANTED) {
//             getGeolocation();
//           }
//           if (requestResult === RESULTS.BLOCKED) {
//             Alert.alert('이 앱은 위치 권한 허용이 필요합니다.', '앱 설정 화면을 열어서 항상 허용으로 바꿔주세요.', [
//               {
//                 text: '네',
//                 // 여기서는 설정을 이용하지만, url 의 스킴을 이용해서 다른 앱으로 이동하는 것도 가능하다.
//                 // ex) tel://01000000000 혹은 sms://01000000000
//                 //  onPress: () => Linking.openSettings(),
//                 onPress: () => openSettings(),
//               },
//               {
//                 text: '아니오',
//                 onPress: () => console.log('No Pressed'),
//                 style: 'cancel',
//               },
//             ]);
//           }
//         }
//       } catch (error) {
//         console.warn('❌ useGeolocation requestPermission error:', JSON.stringify(error, null, 2));
//       }
//     };

//     requestPermission();

//     // Geolocation.getCurrentPosition(onSuccess, onError, {
//     //   enableHighAccuracy: true,
//     //   timeout: 15000, // ! temp value
//     //   maximumAge: 5000, // ! temp value
//     //   // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
//     //   // ! We already have to location permission which is more important)
//     // });

//     // const watchId = Geolocation.watchPosition(onSuccess, onError, {
//     //   enableHighAccuracy: true,
//     // });

//     // * UNMOUNT
//     return () => {
//       console.log('UNMOUNT useGeolocation');
//       // Geolocation.clearWatch(watchId);
//     };
//   }, []);

//   return { isLoading, errorMessage, coordinates };
// };

// export default useGeolocation;

// import { useEffect, useState } from 'react';
// import { Alert } from 'react-native';
// import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
// import Geolocation from 'react-native-geolocation-service';
// import { isIos } from '@constants';

// type useGeolocationProps = {
//   // hasLocationPermission: boolean;
// };

// const useGeolocation = ({}: //  hasLocationPermission
// useGeolocationProps) => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [errorMessage, setErrorMessage] = useState('');
//   const [coordinates, setCoordinates] = useState({ latitude: 0, longitude: 0 });
//   const [permissionStatus, setPermissionStatus] = useState('');

//   console.log('useGeolocation coordinates:', JSON.stringify(coordinates, null, 2));

//   useEffect(() => {
//     // * MOUNT + EVERY RENDER?
//     console.log('MOUNT useGeolocation');
//     // if (!hasLocationPermission) {
//     //   // return false; // !
//     //   // return [coordinates, errorMessage];
//     // }
//     // if (hasLocationPermission) {
//     //   getUserCoordinates();
//     // }
//     // if (permissionStatus === RESULTS.GRANTED) {

//     // }

//     // * UNMOUNT
//     return () => {
//       console.log('UNMOUNT useGeolocation');
//     };
//   });
//   // }, []);

//   const requestPermission = async () => {
//     try {
//       const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
//       const checkResult = await check(permission);
//       if (checkResult === RESULTS.GRANTED) {
//         getUserCoordinates();
//         return;
//       }
//       if (checkResult === RESULTS.DENIED) {
//         const requestResult = await request(permission);
//         if (requestResult === RESULTS.GRANTED) {
//           getUserCoordinates();
//         }
//         if (requestResult === RESULTS.BLOCKED) {
//           Alert.alert('이 앱은 위치 권한 허용이 필요합니다.', '앱 설정 화면을 열어서 항상 허용으로 바꿔주세요.', [
//             {
//               text: '네',
//               // 여기서는 설정을 이용하지만, url 의 스킴을 이용해서 다른 앱으로 이동하는 것도 가능하다.
//               // ex) tel://01000000000 혹은 sms://01000000000
//               //  onPress: () => Linking.openSettings(),
//               onPress: () => openSettings(),
//             },
//             {
//               text: '아니오',
//               onPress: () => console.log('No Pressed'),
//               style: 'cancel',
//             },
//           ]);
//         }
//       }
//     } catch (error) {
//       console.warn('❌ useGeolocation requestPermission error:', JSON.stringify(error, null, 2));
//     }
//   };

//   const getUserCoordinates = () => {
//     // todo: wrap logic in trycatch statement?
//     setIsLoading(true);
//     Geolocation.getCurrentPosition(
//       ({ coords: { latitude, longitude } }) => {
//         console.log('📍useGeolocation Geolocation.getCurrentPosition coords', JSON.stringify(coords, null, 2));
//         setCoordinates({ latitude, longitude });
//         // setErrorMessage(''); // ! delete if unused
//         setIsLoading(false);
//       },
//       (error) => {
//         console.warn('❌ useGeolocation Geolocation.getCurrentPosition error:', JSON.stringify(error, null, 2));
//         setErrorMessage(error.message);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 15000, // ! temp value
//         maximumAge: 5000, // ! temp value
//         // ! (not sure if maximumAge needs to be low because we don't need the coordinates as much?
//         // ! We already have to location permission which is more important)
//       },
//     );
//   };

//   return [coordinates, errorMessage];
// };

// export default useGeolocation;
