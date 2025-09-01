import { useEffect, useState } from 'react';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { isAndroid, isIos } from '@constants';

// TODO: (after MVP): work on hook
// todo: delete file if not needed

interface useLocationPermissionProps {
  // permission: 'ios.permission.LOCATION_WHEN_IN_USE' | 'android.permission.ACCESS_FINE_LOCATION';
}

const useLocationPermission = ({}: // permission
useLocationPermissionProps) => {};

export default useLocationPermission;
