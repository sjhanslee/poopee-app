import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import { Coordinates, RestroomGenderAndFeature } from '@types';
import { isIos } from '@constants';

export * from './countryUtils';
export * from './distanceUtils';
export * from './imageUtils';
export * from './textUtils';
export * from './timeUtils';

// todo (after MVP): delete getPermissions and use custom hooks

// ! refactor
export const getFloorRestroomFeatures = (floorLocations: any) => {
  const restroomFeatures: RestroomGenderAndFeature[] = [];
  floorLocations.forEach((location) => {
    const { restrooms } = location;
    restrooms.forEach((restroom) => {
      const { gender, type, urinal, toilet } = restroom;
      const isPrivateRestroom = type === 'private';
      const isNewGender = restroomFeatures.findIndex((restroomFeature) => restroomFeature.gender === gender) === -1;
      const hasNotAddedAccessibleFeatureForGivenGender = // ! naming
        restroomFeatures.findIndex(
          (restroomFeature) => restroomFeature.gender === gender && restroomFeature.feature === 'accessible',
        ) === -1;

      // for private restroom
      if (isPrivateRestroom) {
        const hasStandardFixtures = urinal.hasStandardUrinal || toilet.hasStandardToilet;
        if (isNewGender && hasStandardFixtures) {
          restroomFeatures.push({ gender, feature: 'standard' });
        }
        const hasAccessibleFixtures = toilet.hasAccessibleToilet;
        if (hasAccessibleFixtures && hasNotAddedAccessibleFeatureForGivenGender) {
          restroomFeatures.push({ gender, feature: 'accessible' });
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          restroomFeatures.push({ gender, feature: 'standard' });
        }
        // todo: add baby changing station-related code
      }
      // for shared restroom
      else {
        const hasStandardFixtures = urinal.standardCount > 0 || toilet.standardCount > 0;
        if (isNewGender && hasStandardFixtures) {
          restroomFeatures.push({ gender, feature: 'standard' });
        }
        const hasAccessibleFixtures = toilet.accessibleCount > 0;
        if (hasAccessibleFixtures && hasNotAddedAccessibleFeatureForGivenGender) {
          restroomFeatures.push({ gender, feature: 'accessible' });
        }
        // * if no fixture info is added
        const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
        if (isNewGender && isNoFixtureInfoAdded) {
          restroomFeatures.push({ gender, feature: 'standard' });
        }
        // todo: add baby changing station-related code
      }
    });
  });
  // console.log('👿👿👿👿👿👿 getFloorRestroomFeatures restroomFeatures:', JSON.stringify(restroomFeatures, null, 2));
  return restroomFeatures;
};

// ! refactor
export const getLocationRestroomFeatures = (restrooms: any) => {
  const restroomFeatures: RestroomGenderAndFeature[] = [];
  restrooms.forEach((restroom) => {
    const { gender, type, urinal, toilet } = restroom;
    const isPrivateRestroom = type === 'private';
    const isNewGender = !restroomFeatures.some((restroomFeature) => restroomFeature.gender === gender);
    const hasNotAddedAccessibleFeatureForGivenGender = // ! naming
      !restroomFeatures.some(
        (restroomFeature) => restroomFeature.gender === gender && restroomFeature.feature === 'accessible',
      );

    // for private restroom
    if (isPrivateRestroom) {
      const hasStandardFixtures = urinal.hasStandardUrinal || toilet.hasStandardToilet;
      if (isNewGender && hasStandardFixtures) {
        restroomFeatures.push({ gender, feature: 'standard' });
      }
      const hasAccessibleFixtures = toilet.hasAccessibleToilet;
      if (hasAccessibleFixtures && hasNotAddedAccessibleFeatureForGivenGender) {
        restroomFeatures.push({ gender, feature: 'accessible' });
      }
      // * if no fixture info is added
      const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
      if (isNewGender && isNoFixtureInfoAdded) {
        restroomFeatures.push({ gender, feature: 'standard' });
      }
      // todo: add baby changing station-related code
    }
    // for shared restroom
    else {
      const hasStandardFixtures = urinal.standardCount > 0 || toilet.standardCount > 0;
      if (isNewGender && hasStandardFixtures) {
        restroomFeatures.push({ gender, feature: 'standard' });
      }
      const hasAccessibleFixtures = toilet.accessibleCount > 0;
      if (hasAccessibleFixtures && hasNotAddedAccessibleFeatureForGivenGender) {
        restroomFeatures.push({ gender, feature: 'accessible' });
      }
      // * if no fixture info is added
      const isNoFixtureInfoAdded = !(hasStandardFixtures || hasAccessibleFixtures);
      if (isNewGender && isNoFixtureInfoAdded) {
        restroomFeatures.push({ gender, feature: 'standard' });
      }
      // todo: add baby changing station-related code
    }
  });
  // console.log('🥶🥶🥶🥶🥶 getLocationRestroomFeatures restroomFeatures:', JSON.stringify(restroomFeatures, null, 2));

  return restroomFeatures;
};

export const getPermissions = async () => {
  console.log('🙏 utils getPermissions LINE_1:');
  try {
    // todo: check both ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION for android
    // ㄴ const checkPermission = isIos ? await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE) : await checkMultiple(...)
    const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    const checkPermission = await check(permission);
    console.log('🙏⭐️1️⃣ utils getPermissions CHECK:', checkPermission);
    // if (checkPermission === RESULTS.UNAVAILABLE) {}; // ! HAVEN'T COME ACROSS THIS YET
    // if (checkPermission === RESULTS.LIMITED) {}; // ! HAVEN'T COME ACROSS THIS YET
    if (checkPermission === RESULTS.DENIED) {
      const requestPermission = await request(permission);
      console.log('🙏⭐️2️⃣ utils getPermissions REQUEST:', requestPermission);
      // if (requestPermission === RESULTS.DENIED) {}; // ! not sure if needed (android)
      return requestPermission === RESULTS.GRANTED;
    } else {
      return checkPermission === RESULTS.GRANTED;
    }
  } catch (error) {
    console.warn('🙏❌ utils getPermissions error', error);
    return false;
    // todo: setErrorMessage
    // todo: add "try again" Alert if this shows up
  }
};

export const getUserCoordinates = () => {
  console.log('getUserCoordinates:');
  const START_TIME = new Date(); // ! temp
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { coords } = position;
        const roundedLatitude = Math.round(coords.latitude * 1000000) / 1000000;
        const roundedLongitude = Math.round(coords.longitude * 1000000) / 1000000;
        const END_TIME = new Date(); // ! temp
        const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000; // ! temp
        console.log('getUserCoordinates ===========', SECONDS, 'SECONDS ==========='); // ! temp
        const roundedCoordinates: Coordinates = { latitude: roundedLatitude, longitude: roundedLongitude };
        console.log(
          '🛠 utils getUserCoordinates success, roundedCoordinates:',
          JSON.stringify(roundedCoordinates, null, 2),
        );
        resolve(roundedCoordinates);
        // console.log('AFTER RESOLVE');
        // return roundedCoordinates;
      },
      (error) => {
        console.warn('🛠❌ utils getUserCoordinates error', error.message); // ✅ _ times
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
    console.warn('🛠❌🛠❌ utils getUserCoordinates error', error.message);
    return error.message; // * this catch statement was crucial to eliminate unhandled Promise rejection warning
  });
};
