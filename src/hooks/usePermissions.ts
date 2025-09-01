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
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>('');

  return { /*permissionStatus,*/ isLoading, errorMessage /*getPermissions,*/ /*getPermissions2*/ };
};

export default usePermissions;