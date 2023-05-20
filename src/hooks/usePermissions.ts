import { useEffect, useState } from 'react';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { PermissionType } from '@types';
import { isAndroid, isIos, platformType } from '@constants';

// TODO: (after MVP): work on hook
// todo: add AppState-related logic

// checkResult
// RESULTS.BLOCKED: // * iOS only // ✅ opening app again after having denied request
// RESULTS.GRANTED: // ✅ opening app again after having accepted request
// RESULTS.DENIED: // ✅ opening app for the first time (a little different for Android)

const PERMISSION_TYPES: any = {
  location: {
    ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
    android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
  },
  camera: {
    ios: PERMISSIONS.IOS.CAMERA,
    android: PERMISSIONS.ANDROID.CAMERA,
  },
  photo_library: {
    ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
    android: PERMISSIONS.ANDROID.READ_MEDIA_IMAGES, // ANDROID.WRITE_EXTERNAL_STORAGE,
  },
};

interface usePermissionsProps {
  permissionType: PermissionType;
}

const usePermissions = ({ permissionType }: usePermissionsProps) => {
  // const [permissionStatus, setPermissionStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');
  // console.log(
  //   '😈1️⃣ usePerm permType',
  //   permissionType,
  //   // 'permStatus',
  //   // permissionStatus,
  //   'isLoading',
  //   isLoading,
  //   'errorMessage',
  //   errorMessage,
  // );

  // useEffect(() => {
  //   // console.log('😈 usePerm MOUNT: call getPerm');
  //   // getPermissions();
  //   console.log('😈 usePerm MOUNT: call NOTHING');

  //   return () => {
  //     console.log('😈 usePerm UNMOUNT');
  //   };
  //   // });
  // }, []); // ! not sure if I need anything inside dependency array

  // const getPermissions2 = async () => {
  //   console.log('🙏 usePerm getPermissions2 LINE_1:');
  //   // setIsLoading(true); // ! delete if unnecessary
  //   try {
  //     // todo: check both ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION for android
  //     // ㄴ const checkPermission = isIos ? await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE) : await checkMultiple(...)
  //     // const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  //     const permission = PERMISSION_TYPES[permissionType][platformType];
  //     console.log('permission:', permission);
  //     const checkPermission = await check(permission);
  //     console.log('🙏⭐️1️⃣ usePerm getPermissions2 CHECK:', checkPermission);
  //     // if (checkPermission === RESULTS.UNAVAILABLE) {}; // ! HAVEN'T COME ACROSS THIS YET
  //     // if (checkPermission === RESULTS.LIMITED) {}; // * ex. when user only allows access to selected photos in photo library
  //     if (checkPermission === RESULTS.DENIED) {
  //       const requestPermission = await request(permission);
  //       console.log('🙏⭐️2️⃣ usePerm getPermissions2 REQUEST:', requestPermission);
  //       // if (requestPermission === RESULTS.DENIED) {}; // ! not sure if needed (android)
  //       return requestPermission === RESULTS.GRANTED;
  //     } else {
  //       return checkPermission === RESULTS.GRANTED || checkPermission === RESULTS.LIMITED; // todo: make sure 'limited' works (I think it's supposed to only show selected photos in the photo library)
  //     }
  //   } catch (error) {
  //     console.warn('🙏❌ usePerm getPermissions2 error', error);
  //     setErrorMessage(error); // ! testing
  //     return false;
  //     // todo: setErrorMessage
  //     // todo: add "try again" Alert if this shows up
  //   } finally {
  //     console.log('🙏 usePerm getPermissions2 FINALLY');
  //     // setIsLoading(false); // ! delete if unnecessary
  //   }
  // };

  // const getPermissions = async () => {
  //   console.log('😈 usePerm getPerm LINE 1 🏁');
  //   setIsLoading(true);
  //   try {
  //     // * if device is neither iOS or Android, return
  //     // ! probs won't need this logic since it's the same thing as checkResult === RESULTS.UNAVAILABLE
  //     // if (!isIos && !isAndroid) {
  //     //   console.log('❌ usePermissions getPermissions IS NEITHER IOS OR ANDROID, RETURN ❌');
  //     //   setHasPermission(false); // !
  //     //   return;
  //     // }
  //     // * CHECK
  //     const permission = PERMISSION_TYPES[permissionType][platformType];
  //     console.log('😈 usePerm PERMISSION_TYPES[permissionType][platformType]', permission);
  //     const checkResult = await check(permission);
  //     console.log('😈👀 usePerm getPerm CHECKRESULT:', checkResult);

  //     if (checkResult === RESULTS.DENIED) {
  //       console.log('usePerm getPerm CHECK_RESULT === RESULTS.DENIED');
  //       const requestResult = await request(permission);
  //       console.log('😈👀 usePerm getPerm REQUEST_RESULT:', requestResult);
  //       setPermissionStatus(requestResult);
  //       return requestResult;
  //       // ! not sure about logic going back to RESULTS.DENIED for Android
  //     } else {
  //       console.log('😈 usePerm getPerm CHECKRESULT !== RESULTS.DENIED');
  //       setPermissionStatus(checkResult); // UNAVAILABLE | BLOCKED (iOS only) | LIMITED (iOS only) | GRANTED
  //       return checkResult;
  //     }
  //     // switch (checkResult) {
  //     //   case RESULTS.UNAVAILABLE:
  //     //     console.log('1️⃣ This feature is not available (on this device / in this context). RETURN');
  //     //     setPermissionStatus(RESULTS.UNAVAILABLE);
  //     //     return;
  //     //   case RESULTS.BLOCKED: // * iOS only // ✅ opening app again after having denied request
  //     //     console.log('2️⃣ The permission is denied and not requestable anymore. RETURN');
  //     //     // todo: show modal to usher user to openSettings
  //     //     setPermissionStatus(RESULTS.BLOCKED);
  //     //     return;
  //     //   case RESULTS.LIMITED: // * iOS only
  //     //     console.log('3️⃣ The permission is limited: some actions are possible. RETURN');
  //     //     return;
  //     //   case RESULTS.GRANTED: // ✅ opening app again after having accepted request
  //     //     console.log('4️⃣ The permission is already granted. RETURN');
  //     //     // getUserCoordinates();
  //     //     // todo: add checkLocationAccuracy or requestLocationAccuracy
  //     //     setPermissionStatus(RESULTS.GRANTED);
  //     //     return;
  //     //   // * CAN REQUEST
  //     //   case RESULTS.DENIED: // ✅ opening app for the first time
  //     //     console.log('5️⃣ The permission has not been requested / is denied but requestable');
  //     //     break;
  //     //   default: // do nothing
  //     //     break;
  //     // }

  //     // // * REQUEST
  //     // const requestResult = await request(permission);
  //     // console.log('👀 getPermissions requestResult:', requestResult);
  //     // if (requestResult === RESULTS.BLOCKED) {
  //     //   console.log('6️⃣ The user did not accept the request. RETURN'); // ✅ denied request
  //     //   // alertUserToAllowLocation(); // * alert user that they need to allow location permission so go to settings
  //     //   setPermissionStatus(RESULTS.BLOCKED);
  //     //   return;
  //     // }
  //     // // * Android only
  //     // if (requestResult === RESULTS.DENIED) {
  //     //   // Alert.alert('8️⃣ Not sure if this will even show lol'); // ! delete if unnecessary (added for Android potentially)
  //     // }
  //     // if (requestResult === RESULTS.GRANTED) {
  //     //   // Alert.alert('7️⃣ PERMISSION GRANTED 🎉🎉🎉'); // ✅ accepted request
  //     //   // * add logic here
  //     //   // getUserCoordinates();
  //     //   console.log('🏁 getPermissions FINISH');
  //     //   // todo: add checkLocationAccuracy or requestLocationAccuracy
  //     //   setPermissionStatus(RESULTS.GRANTED);
  //     // }
  //   } catch (error) {
  //     // Alert.alert('getPermissions error', err.message);
  //     console.warn('😈❌ usePerm getPerm error:', JSON.stringify(error, null, 2));
  //     setErrorMessage(error.message);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return { /*permissionStatus,*/ isLoading, errorMessage /*getPermissions,*/ /*getPermissions2*/ };
};

export default usePermissions;
// const usePermissions = ({ permission }: usePermissionsProps) => {
//   const [hasPermission, setHasPermission] = useState(false);

//   const isInvalidDevice = !isIos && !isAndroid;

//   useEffect(() => {
//     console.log('MOUNT usePermissions');

//     return () => {
//       console.log('UNMOUNT usePermissions');
//     };
//     // });
//   }, []);

//   const getPermissions = async () => {
//     console.log('🏁 getPermissions:');
//     try {
//       // * if device is neither iOS or Android, return
//       if (isInvalidDevice) {
//         console.log('❌ getPermissions IS NEITHER IOS OR ANDROID, RETURN ❌');
//         return;
//       }
//       // ! naming
//       const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
//       // * CHECK
//       const checkResult = await check(permission);
//       console.log('👀 getPermissions checkResult:', checkResult);

//       switch (checkResult) {
//         case RESULTS.UNAVAILABLE:
//           // Alert.alert('1️⃣ This feature is not available (on this device / in this context). RETURN');
//           return;
//         case RESULTS.BLOCKED: // * iOS only // ✅ opening app again after having denied request
//           // Alert.alert('2️⃣ The permission is denied and not requestable anymore. RETURN');
//           return;
//         case RESULTS.LIMITED: // * iOS only
//           // Alert.alert('3️⃣ The permission is limited: some actions are possible. RETURN');
//           return;
//         case RESULTS.GRANTED: // ✅ opening app again after having accepted request
//           // Alert.alert('4️⃣ The permission is already granted. RETURN');
//           // getUserCoordinates();
//           // todo: add checkLocationAccuracy or requestLocationAccuracy
//           return;
//         // * CAN REQUEST
//         case RESULTS.DENIED: // ✅ opening app for the first time
//           console.log('5️⃣ The permission has not been requested / is denied but requestable');
//           break;
//         default: // do nothing
//           break;
//       }

//       // * REQUEST
//       const requestResult = await request(permission);
//       console.log('👀 getPermissions requestResult:', requestResult);
//       if (requestResult === RESULTS.BLOCKED) {
//         console.log('6️⃣ The user did not accept the request. RETURN'); // ✅ denied request
//         // alertUserToAllowLocation(); // * alert user that they need to allow location permission so go to settings
//         return;
//       }
//       // * Android only
//       if (requestResult === RESULTS.DENIED) {
//         // Alert.alert('8️⃣ Not sure if this will even show lol'); // ! delete if unnecessary (added for Android potentially)
//       }
//       if (requestResult === RESULTS.GRANTED) {
//         // Alert.alert('7️⃣ PERMISSION GRANTED 🎉🎉🎉'); // ✅ accepted request
//         // * add logic here
//         // getUserCoordinates();
//         console.log('🏁 getPermissions FINISH');
//         // todo: add checkLocationAccuracy or requestLocationAccuracy
//       }
//     } catch (err) {
//       // Alert.alert('getPermissions error', err.message);
//       console.warn('❌ getPermissions error:', JSON.stringify(err, null, 2));
//     }
//   };
// };

// export default usePermissions;
