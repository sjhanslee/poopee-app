import React, { useEffect } from 'react';
import { NativeModules, StatusBar } from 'react-native';
import Config from 'react-native-config';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { createUploadLink } from 'apollo-upload-client';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation';
// import ErrorBoundary from './components/atoms/ErrorBoundary';
// import { Text } from '@atoms';
import { isAndroid } from '@constants';
// import { BASE_URL } from '@env'; // ! delete?
console.log('Config.IS_PRODUCTION:', Config.IS_PRODUCTION);
console.log('Config.IS_PRODUCTION type:', typeof Config.IS_PRODUCTION);
console.log('Config.BASE_URL:', Config.BASE_URL);
console.log('Config.GOOGLE_MAPS_API_KEY:', Config.GOOGLE_MAPS_API_KEY);
console.log('Config.TEMP_LOG_ON_BUILD:', Config.TEMP_LOG_ON_BUILD);
// import { version } from '../package.json';
// import * as Sentry from '@sentry/react-native';

// console.log('version:', version);
// console.log('__DEV__', __DEV__);
// const environment = process.env.NODE_ENV;
// console.log('environment:', environment);

// todo: move GestureHandlerRootView inwards (only wrapping AppNavigator) if that's how it's supposed to be
// todo: delete StatusBar component if unnecessary

// Sentry.init({
//   dsn: 'https://ae69b5a238b645849071ffade6bc8eb9@o4504826447986688.ingest.sentry.io/4504826452180992',
//   enableNative: false, // ! temp
//   environment: 'development',
//   // Set tracesSampleRate to 1.0 to capture 100% of transactions for performance monitoring.
//   // We recommend adjusting this value in production.
//   tracesSampleRate: 1.0,
// });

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

  // throw new Error('My first Sentry error!');
  // Sentry.nativeCrash();

  return (
    // <ErrorBoundary fallback={<Text>SOMETHING WENT WRONG</Text>}>
    <ApolloProvider client={client}>
      {/* <SafeAreaProvider> */}
      <GestureHandlerRootView style={{ flex: 1 }}>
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

export default App;
// export default Sentry.wrap(App);
