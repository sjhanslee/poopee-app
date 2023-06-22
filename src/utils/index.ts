import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import { roundDecimalNumber } from './distanceUtils';
import { Coordinates, FloorInput, PermissionType, RestroomGenderAndFeature } from '@types';
import { platformType } from '@constants';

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
  // * sort genders and toilet types - ChatGPT help 4/29/2023
  restroomFeatures.sort((a, b) => {
    const genderOrder = { male: 0, female: 1, unisex: 2 }; // define the order of gender values
    const featureOrder = { standard: 0, accessible: 1 }; // define the order of feature values
    if (genderOrder[a.gender] < genderOrder[b.gender]) {
      return -1;
    } else if (genderOrder[a.gender] > genderOrder[b.gender]) {
      return 1;
    } else {
      // if gender values are the same
      if (featureOrder[a.feature] < featureOrder[b.feature]) {
        return -1;
      } else if (featureOrder[a.feature] > featureOrder[b.feature]) {
        return 1;
      } else {
        return 0;
      }
    }
  });
  // console.log('👿👿👿👿👿👿 getFloorRestroomFeatures restroomFeatures:', JSON.stringify(restroomFeatures, null, 2));
  return restroomFeatures;
};

// ! refactor
// todo: also rename restroomFeatures to something like gendersAndToiletTypes or gendersAndToiletVariants?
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

// todo: refactor
// * returns true if every female restroom in every location of a place has no info
export const allFemaleRestroomsHaveNoFixturesInfo = (
  floors: FloorInput[],
  restroomFeatures: RestroomGenderAndFeature,
) => {
  const noFemaleRestroom =
    restroomFeatures.findIndex((restroomFeature) => {
      return restroomFeature.gender === 'female';
    }) === -1;
  if (noFemaleRestroom) {
    return false; // If female restroom doesn't not exist, return false
  }
  for (let i = 0; i < floors.length; i++) {
    const locations = floors[i].locations;
    for (let j = 0; j < locations.length; j++) {
      const restrooms = locations[j].restrooms;
      for (let k = 0; k < restrooms.length; k++) {
        const restroom = restrooms[k];
        if (restroom.gender === 'female') {
          if (restroom.type === 'shared') {
            if (
              restroom.toilet.standardCount > 0 ||
              restroom.toilet.accessibleCount > 0 ||
              restroom.urinal.standardCount > 0 ||
              restroom.urinal.hasTroughUrinal
            ) {
              return false; // If any shared restroom has any info, return false
            }
          }
          if (restroom.type === 'private') {
            if (
              restroom.toilet.hasStandardToilet ||
              restroom.toilet.hasAccessibleToilet ||
              restroom.urinal.hasStandardUrinal ||
              restroom.urinal.hasTroughUrinal
            ) {
              return false; // If any private restroom has any info, return false
            }
          }
        }
      }
    }
  }
  return true; // If all female restrooms have no info, return true
};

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

export const getPermissions = async (permissionType: PermissionType) => {
  // console.log('🛠 utils#1 getPermissions LINE_1:');
  try {
    // todo: check both ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION for android
    // ㄴ const checkPermission = isIos ? await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE) : await checkMultiple(...)
    // const permission = isIos ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
    const permission = PERMISSION_TYPES[permissionType][platformType];
    // console.log('🛠 utils#1 getPermissions permission:', permission);
    const checkPermission = await check(permission);
    // console.log('🛠 ✅ utils#1 getPermissions CHECK:', checkPermission);
    // if (checkPermission === RESULTS.UNAVAILABLE) {}; // finally came across this when trying to access photo library in android simulator
    // if (checkPermission === RESULTS.LIMITED) {}; // * ex. when user only allows access to selected photos in photo library
    if (checkPermission === RESULTS.DENIED) {
      const requestPermission = await request(permission);
      // console.log('🛠 ✅ utils#1 getPermissions REQUEST:', requestPermission);
      // if (requestPermission === RESULTS.DENIED) {}; // ! not sure if needed (android)
      return requestPermission === RESULTS.GRANTED;
    } else {
      return checkPermission === RESULTS.GRANTED || checkPermission === RESULTS.LIMITED; // todo: make sure 'limited' works (I think it's supposed to only show selected photos in the photo library)
    }
  } catch (error) {
    console.warn('🛠 ❌ utils#1 getPermissions error', error);
    return false;
    // todo: setErrorMessage
    // todo: add "try again" Alert if this shows up
  } finally {
    // console.log('🛠 utils#1 getPermissions FINALLY');
  }
};

export const getUserCoordinates = async () => {
  // console.log('🛠 utils#2 getUserCoordinates:');
  // const START_TIME = new Date(); // ! temp
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { coords } = position;
        const latitude = roundDecimalNumber(coords.latitude);
        const longitude = roundDecimalNumber(coords.longitude);
        // const END_TIME = new Date(); // ! temp
        // const SECONDS = (END_TIME.getTime() - START_TIME.getTime()) / 1000; // ! temp
        // console.log('🛠 ⏰ utils#2 getUserCoordinates ===========', SECONDS, 'SECONDS ==========='); // ! temp
        const coordinates: Coordinates = { latitude, longitude };
        // console.log('🛠 ✅ utils#2 getUserCoordinates success, coordinates:', JSON.stringify(coordinates, null, 2));
        resolve(coordinates);
        // console.log('AFTER RESOLVE');
        // return roundedCoordinates;
      },
      (error) => {
        console.warn('🛠 ❌ utils#2 getUserCoordinates Geolocation error', error.message); // ✅ _ times
        // todo: add "try again" Alert if this shows up
        reject(new Error(error.message)); // todo: find out why this rejection doesn't seem to do anything
        // reject(error.message);
      },
      {
        // enableHighAccuracy: true, // ! delete, may be the reason why it's sometimes taking 10 seconds to get location
        enableHighAccuracy: false, // ! default is false, delete if it still doesn't fix 10 seconds delay
        accuracy: { android: 'balanced', ios: 'nearestTenMeters' },
        // accuracy: { android: 'low', ios: 'reduced' },
        timeout: 15000, // ! temp value
        maximumAge: 20000, // ! temp value
      },
    );
  }).catch((error) => {
    console.warn('🛠 ❌ utils#2 getUserCoordinates error', error.message);
    return error.message; // * this catch statement was crucial to eliminate unhandled Promise rejection warning
  });
};

// todo: use cleansePendingPlace function in Backup Code page in Notion if assuming that the submitted place format is correct is risky
const omitTypename = (key: string, value: any) => (key === '__typename' ? undefined : value);

export const getCleansedObject = (obj: any) => {
  // console.log('getCleansedObject called');
  // console.log('BEFORE getCleansedObject obj:', JSON.stringify(obj, null, 2));
  const cleansedObject = JSON.parse(JSON.stringify(obj), omitTypename);
  // console.log('AFTER getCleansedObject cleansedObject:', JSON.stringify(cleansedObject, null, 2));
  return cleansedObject;
};
