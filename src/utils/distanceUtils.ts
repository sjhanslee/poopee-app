const EARTH_RADIUS_IN_KM = 6371; // 6377.830272
const EARTH_RADIUS_IN_MILES = 3958.7558657;
const MILLION = 1000000;

const degreesToRadius = (angle: number) => {
  return (angle * Math.PI) / 180;
};

// todo: get rid of getDistance function if React Native Maps API calculates distance for us
// todo: need to provide distance in imperial units as well

// const earthRadiusKm = 6371; // Radius of the Earth in kilometers
// const dLat = degreesToRadius(placeLatitude - userLatitude);
// const dLon = degreesToRadius(placeLongitude - userLongitude);
// const radLat1 = degreesToRadius(userLatitude);
// const radLat2 = degreesToRadius(placeLatitude);

// const a =
//   Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//   Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(radLat1) * Math.cos(radLat2);
// const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
// const distance = earthRadiusKm * c; // Distance in kilometers
// console.log('getDistance distance:', distance);
// return distance;

export const getDistanceInKmOrMiles = (
  [userLatitude, userLongitude]: number[],
  [placeLatitude, placeLongitude]: number[],
  measurementSystem: 'metric' | 'imperial',
) => {
  // console.log('🧮 getDistanceInKmOrMiles:');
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
    // console.log('getDistanceInKmOrMiles distanceInKm:', distanceInKm);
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

    // console.log('getDistanceInKmOrMiles distanceInMiles:', distanceInMiles);
    return distanceInMiles;
  }
};

// * if distance is less than 1km, convert to meters
export const reformatMetricDistance = (distanceInKm: number) => {
  // console.log('🧮 reformatMetricDistance:', distanceInKm);
  if (typeof distanceInKm !== 'number') return 'INVALID INPUT';
  const reformattedDistance =
    distanceInKm >= 1 ? `${Math.round(distanceInKm * 10) / 10} km` : `${Math.round(distanceInKm * 1000)} m`;
  // console.log('reformatMetricDistance reformattedDistance:', reformattedDistance);
  return reformattedDistance;
};

// * if distance is less than 1km, convert to meters
export const reformatImperialDistance = (distanceInMiles: number) => {
  // console.log('🧮 reformatImperialDistance:', distanceInMiles);
  if (typeof distanceInMiles !== 'number') return 'INVALID INPUT';
  const reformattedDistance =
    distanceInMiles >= 0.1 ? `${Math.round(distanceInMiles * 10) / 10} mi` : `${Math.round(distanceInMiles * 5280)} ft`;
  // console.log('reformatImperialDistance reformattedDistance:', reformattedDistance);
  return reformattedDistance;
};

export const roundDecimalNumber = (number: number) => {
  return Math.round(number * MILLION) / MILLION;
};
