import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { check, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import usePermissions from './usePermissions';
import { isAndroid, isIos } from '@constants';
import { roundDecimalNumber } from '@utils';
import { Coordinates } from '@types';

// TODO: (after MVP): work on hook

const useGeolocation = () => {
  const { getPermissions2 } =
    usePermissions({ permissionType: 'location' });

  const getUserCoordinates = async () => {
    const START_TIME = new Date(); // ! temp
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          const { coords } = position;
          const latitude = roundDecimalNumber(coords.latitude);
          const longitude = roundDecimalNumber(coords.longitude);
          const END_TIME = new Date(); // ! temp
          const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000; // ! temp
          const coordinates: Coordinates = { latitude, longitude };
          resolve(coordinates);
        },
        (error) => {
          console.warn('🌏❌ useGeol getUserCoordinates error', error.message); // ✅ _ times
          // todo: add "try again" Alert if this shows up
          reject(new Error(error.message)); // todo: find out why this rejection doesn't seem to do anything
        },
        {
          enableHighAccuracy: true,
          timeout: 15000, // ! temp value
          maximumAge: 20000, // ! temp value
        },
      );
    }).catch((error) => {
      return error.message; // * this catch statement was crucial to eliminate unhandled Promise rejection warning
    });
  };

  return {
    // isLoading,
    // errorMessage,
    // coordinates,
    // getGeolocation,
  };
};

export default useGeolocation;