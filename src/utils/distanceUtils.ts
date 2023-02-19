const EARTH_RADIUS = 6377.830272;

const convertToRadius = (angle: number) => {
  return (angle * Math.PI) / 180;
};

// todo: get rid of getDistance function if React Native Maps API calculates distance for us
// todo: need to provide distance in imperial units as well

export const getDistance = ([userLatitude, userLongitude]: number[], [placeLatitude, placeLongitude]: number[]) => {
  // console.log('🧮 getDistance:');
  const userLatitudeInRadius = convertToRadius(userLatitude);
  const userLongitudeInRadius = convertToRadius(userLongitude);
  const placeLatitudeInRadius = convertToRadius(placeLatitude);
  const placeLongitudeInRadius = convertToRadius(placeLongitude);

  const distanceInKm =
    EARTH_RADIUS *
    Math.acos(
      Math.sin(userLatitudeInRadius) * Math.sin(placeLatitudeInRadius) +
        Math.cos(userLatitudeInRadius) *
          Math.cos(placeLatitudeInRadius) *
          Math.cos(placeLongitudeInRadius - userLongitudeInRadius),
    );

  // console.log('getDistance distanceInKm:', distanceInKm);
  return distanceInKm;
};

// * if distance is less than 1km, convert to meters
export const convertDistanceFormat = (distanceInKm: number) => {
  // console.log('🧮 convertDistanceFormat:', distanceInKm);
  if (typeof distanceInKm !== 'number') return 'INVALID INPUT';
  const formattedDistance =
    distanceInKm >= 1 ? `${Math.round(distanceInKm * 10) / 10}km` : `${Math.round(distanceInKm * 1000)}m`;
  // console.log('convertDistanceFormat formattedDistance:', formattedDistance);
  return formattedDistance;
};

const MILLION = 1000000;

export const roundDecimalNumber = (number: number) => {
  return Math.round(number * MILLION) / MILLION;
};
