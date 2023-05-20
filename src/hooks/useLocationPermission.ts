import { useEffect, useState } from 'react';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { isAndroid, isIos } from '@constants';

// TODO: (after MVP): work on hook
// todo: delete file if not needed

interface useLocationPermissionProps {
  // permission: 'ios.permission.LOCATION_WHEN_IN_USE' | 'android.permission.ACCESS_FINE_LOCATION';
}

const useLocationPermission = ({}: // permission
useLocationPermissionProps) => {
  // useEffect(() => {
  //   console.log('MOUNT useLocationPermission');
  // });
  // }, []);
  // const getLocationPermissions = async () => {
  //   console.log('🏁 getLocationPermissions:');
  //   try {
  //     // * if device is neither iOS or Android, return
  //     if (!isIos && !isAndroid) {
  //       console.log('❌ getLocationPermissions IS NEITHER IOS OR ANDROID, RETURN ❌');
  //       return;
  //     }
  //     // ! naming
  //     const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  //     // * CHECK
  //     const checkResult = await check(permission);
  //     console.log('👀 getLocationPermissions checkResult:', checkResult);
  //     switch (checkResult) {
  //       case RESULTS.UNAVAILABLE:
  //         // Alert.alert('1️⃣ This feature is not available (on this device / in this context). RETURN');
  //         return;
  //       case RESULTS.BLOCKED: // * iOS only // ✅ opening app again after having denied request
  //         // Alert.alert('2️⃣ The permission is denied and not requestable anymore. RETURN');
  //         return;
  //       case RESULTS.LIMITED: // * iOS only
  //         // Alert.alert('3️⃣ The permission is limited: some actions are possible. RETURN');
  //         return;
  //       case RESULTS.GRANTED: // ✅ opening app again after having accepted request
  //         // Alert.alert('4️⃣ The permission is already granted. RETURN');
  //         // getUserCoordinates();
  //         // todo: add checkLocationAccuracy or requestLocationAccuracy
  //         return;
  //       // * CAN REQUEST
  //       case RESULTS.DENIED: // ✅ opening app for the first time
  //         console.log('5️⃣ The permission has not been requested / is denied but requestable');
  //         break;
  //       default: // do nothing
  //         break;
  //     }
  //     // * REQUEST
  //     const requestResult = await request(permission);
  //     console.log('👀 getLocationPermissions requestResult:', requestResult);
  //     if (requestResult === RESULTS.BLOCKED) {
  //       console.log('6️⃣ The user did not accept the request. RETURN'); // ✅ denied request
  //       // alertUserToAllowLocation(); // * alert user that they need to allow location permission so go to settings
  //       return;
  //     }
  //     // * Android only
  //     if (requestResult === RESULTS.DENIED) {
  //       // Alert.alert('8️⃣ Not sure if this will even show lol'); // ! delete if unnecessary (added for Android potentially)
  //     }
  //     if (requestResult === RESULTS.GRANTED) {
  //       // Alert.alert('7️⃣ PERMISSION GRANTED 🎉🎉🎉'); // ✅ accepted request
  //       // * add logic here
  //       // getUserCoordinates();
  //       console.log('🏁 getLocationPermissions FINISH');
  //       // todo: add checkLocationAccuracy or requestLocationAccuracy
  //     }
  //   } catch (err) {
  //     // Alert.alert('getLocationPermissions error', err.message);
  //     console.warn('❌ getLocationPermissions error:', JSON.stringify(err, null, 2));
  //   }
  // };
};

export default useLocationPermission;
