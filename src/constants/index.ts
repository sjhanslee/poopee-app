import Config from 'react-native-config';

export * from './colors';
export * from './fonts';
export * from './dimensions';
export { default as icons } from './icons';
export { default as defaultStyles } from './styles';
export * from './temp';
export * from './tempGlobalStates';
export * from './times';

export const isProduction = Config.ENV === 'production';
export const isStaging = Config.ENV === 'staging';
