import React, { useEffect } from 'react';
import { NativeModules, StatusBar } from 'react-native';
import Config from 'react-native-config';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { createUploadLink } from 'apollo-upload-client';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import * as Sentry from '@sentry/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppNavigator } from './navigation';
import { Text } from '@atoms';
import { colors, isAndroid, isStaging } from '@constants';
import { version as appVersionNumber } from '../package.json';

// todo: move GestureHandlerRootView inwards (only wrapping AppNavigator) if that's how it's supposed to be
// todo: delete StatusBar component if unnecessary

Sentry.init({
  dsn: Config.SENTRY_DSN,
  enableNative: true,
  environment: Config.ENV,
  release: appVersionNumber,
  sampleRate: 1.0, // ! temp - keep it as 1.0 until we get enough users
  tracesSampleRate: 1.0, // ! temp - keep it as 1.0 until we get enough users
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

  return (
    <ApolloProvider client={client}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        {isStaging && <Text style={{ position: 'absolute', paddingLeft: 75, color: colors.RED, zIndex: 1 }}>STG</Text>}
        <NavigationContainer>
          <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} translucent />
          <AppNavigator />
        </NavigationContainer>
      </GestureHandlerRootView>
    </ApolloProvider>
  );
};

export default Sentry.wrap(App);
