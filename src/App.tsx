import React, { useEffect } from 'react';
import { NativeModules, StatusBar } from 'react-native';
import Config from 'react-native-config';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { createUploadLink } from 'apollo-upload-client';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import * as Sentry from '@sentry/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation';
// import ErrorBoundary from './components/atoms/ErrorBoundary';
import { Text } from '@atoms';
import { colors, isAndroid, isStaging } from '@constants';
// import { BASE_URL } from '@env'; // ! delete?
import { version as appVersionNumber } from '../package.json';

// console.log('Config.IS_PRODUCTION:', Config.IS_PRODUCTION);
// console.log('Config.ENV:', Config.ENV);
// console.log('Config.BASE_URL:', Config.BASE_URL);
// console.log('Config.GOOGLE_MAPS_API_KEY:', Config.GOOGLE_MAPS_API_KEY);
// console.log('Config.SENTRY_DSN:', Config.SENTRY_DSN);
// console.log('Config.TEMP_LOG_ON_BUILD:', Config.TEMP_LOG_ON_BUILD);
// console.log('appVersionNumber:', appVersionNumber);
// console.log('__DEV__', __DEV__);
// const environment = process.env.NODE_ENV;
// console.log('environment:', environment);

// todo: move GestureHandlerRootView inwards (only wrapping AppNavigator) if that's how it's supposed to be
// todo: delete StatusBar component if unnecessary

Sentry.init({
  dsn: Config.SENTRY_DSN,
  enableNative: true,
  environment: Config.ENV,
  release: appVersionNumber,
  // ! We recommend adjusting values below in production.
  // sampleRate: isProduction ? 0.5 : 1.0, // * ERROR MONITORING // default is 1.0 which means that 100% of error events are sent
  // tracesSampleRate: isProduction ? 0.5 : 1.0, // * PERFORMANCE MONITORING // Set tracesSampleRate to 1.0 to capture 100% of transactions for performance monitoring.
  sampleRate: 1.0, // ! temp - keep it as 1.0 until we get enough users
  tracesSampleRate: 1.0, // ! temp - keep it as 1.0 until we get enough users
  // onReady: () => console.log('😎 SENTRY READY'),
});

const App = () => {
  const uploadLink = createUploadLink({
    uri: `${Config.BASE_URL}/gql`,
    headers: { 'apollo-require-preflight': true },
  });

  const client = new ApolloClient({
    link: uploadLink,
    cache: new InMemoryCache(), // cache: new InMemoryCache({ addTypename: false })
  });

  useEffect(() => {
    if (isAndroid) {
      // console.log('🤖🤖🤖 App.tsx ANDROID ON MOUNT 🤖🤖🤖');
      NativeModules.SplashScreenModule.hide();
    }
  }, []);

  useEffect(() => {
    getStoredMeasurementSystem();
  }, []);

  const getStoredMeasurementSystem = async () => {
    try {
      const currentlyStoredMeasurementSystem = await AsyncStorage.getItem('measurement_system');
      // If currently stored measurement system is null, set it to 'imperial'
      if (currentlyStoredMeasurementSystem === null) {
        await AsyncStorage.setItem('measurement_system', 'imperial');
      }
    } catch (error) {
      console.warn('getStoredMeasurementSystem error:', error);
    }
  };

  // throw new Error('My NEW first Sentry error!');
  // Sentry.nativeCrash();

  return (
    // <ErrorBoundary fallback={<Text>SOMETHING WENT WRONG</Text>}>
    <ApolloProvider client={client}>
      {/* <SafeAreaProvider> */}
      <GestureHandlerRootView style={{ flex: 1 }}>
        {isStaging && <Text style={{ position: 'absolute', paddingLeft: 75, color: colors.RED, zIndex: 1 }}>STG</Text>}
        <NavigationContainer>
          <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} translucent />
          <AppNavigator />
        </NavigationContainer>
      </GestureHandlerRootView>
      {/* </SafeAreaProvider> */}
    </ApolloProvider>
    // </ErrorBoundary>
  );
};

// export default App;
export default Sentry.wrap(App);
