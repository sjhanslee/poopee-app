const EARTH_RADIUS_IN_KM = 6371; // 6377.830272
const EARTH_RADIUS_IN_MILES = 3958.7558657;
const MILLION = 1000000;

const degreesToRadius = (angle: number) => {
  return (angle * Math.PI) / 180;
};

// todo: get rid of getDistance function if React Native Maps API calculates distance for us
// todo: need to provide distance in imperial units as well

export const getDistanceInKmOrMiles = (
  [userLatitude, userLongitude]: number[],
  [placeLatitude, placeLongitude]: number[],
  measurementSystem: 'metric' | 'imperial',
) => {
  const userLatitudeInRadius = degreesToRadius(userLatitude);
  const userLongitudeInRadius = degreesToRadius(userLongitude);
  const placeLatitudeInRadius = degreesToRadius(placeLatitude);
  const placeLongitudeInRadius = degreesToRadius(placeLongitude);

  if (measurementSystem === 'metric') {
    const distanceInKm =
      EARTH_RADIUS_IN_KM *
      Math.acos(
        Math.sin(userLatitudeInRadius) * Math.sin(placeLatitudeInRadius) +
          Math.cos(userLatitudeInRadius) *
            Math.cos(placeLatitudeInRadius) *
            Math.cos(placeLongitudeInRadius - userLongitudeInRadius),
      );

    return distanceInKm;
  } else {
    const distanceInMiles =
      EARTH_RADIUS_IN_MILES *
      Math.acos(
        Math.sin(userLatitudeInRadius) * Math.sin(placeLatitudeInRadius) +
          Math.cos(userLatitudeInRadius) *
            Math.cos(placeLatitudeInRadius) *
            Math.cos(placeLongitudeInRadius - userLongitudeInRadius),
      );

    return distanceInMiles;
  }
};

// * if distance is less than 1km, convert to meters
export const reformatMetricDistance = (distanceInKm: number) => {
  if (typeof distanceInKm !== 'number') return 'INVALID INPUT';
  const reformattedDistance =
    distanceInKm >= 1 ? `${Math.round(distanceInKm * 10) / 10} km` : `${Math.round(distanceInKm * 1000)} m`;
  return reformattedDistance;
};

// * if distance is less than 1km, convert to meters
export const reformatImperialDistance = (distanceInMiles: number) => {
  if (typeof distanceInMiles !== 'number') return 'INVALID INPUT';
  const reformattedDistance =
    distanceInMiles >= 0.1 ? `${Math.round(distanceInMiles * 10) / 10} mi` : `${Math.round(distanceInMiles * 5280)} ft`;
  return reformattedDistance;
};

export const roundDecimalNumber = (number: number) => {
  return Math.round(number * MILLION) / MILLION;
};
