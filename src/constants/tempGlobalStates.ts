// todo: do permissions-related code, save user coordinates in global state using Context API, then delete this file

export const TEMP_INITIAL_REGION = {
  latitude: 40.73616,
  longitude: -73.991504,
  // latitudeDelta: 0.09129671554403274,
  // longitudeDelta: 0.066,
  latitudeDelta: 0.011902,
  longitudeDelta: 0.08368,
};

// * NEW YORK
export const TEMP_USER_COORDINATES = {
  latitude: 40.73616,
  longitude: -73.991504,
  // latitude: 37.55117, // Seoul
  // longitude: 126.988228,
  // latitudeDelta: 0.09129671554403274,
  // longitudeDelta: 0.066,

  // latitude: 40.735805, // New York
  // longitude: -73.990362,
  // latitude: 40.764338, // New York ,
  // longitude: -73.973037,
  // latitude: 37.510055, // Seoul
  // longitude: 127.002231,
  // latitudeDelta: 0.0007468040121452191,
  // longitudeDelta: 0.000523027303586332,
};

const TEMP_INITIAL_DELTA = {
  latitudeDelta: 0.09129671554403274,
  longitudeDelta: 0.066,
};

const TEMP_LANGUAGE_CODE = 'en'; // 'en' | 'ko' // todo: manage in global state

const TEMP_UNIT_OF_MEASUREMENT = 'metric'; // 'metric' | 'imperial' // todo: manage in global state
