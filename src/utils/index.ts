import { RestroomGenderAndFeature } from '@types';
export * from './countryUtils';
export * from './distanceUtils';
export * from './imageUtils';
export * from './textUtils';
export * from './timeUtils';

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
