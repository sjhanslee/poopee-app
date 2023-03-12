import React, { useEffect } from 'react';
import { NativeModules, StatusBar } from 'react-native';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { createUploadLink } from 'apollo-upload-client';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation';
// import ErrorBoundary from './components/atoms/ErrorBoundary';
// import { Text } from '@atoms';
import { isAndroid } from '@constants';
import { BASE_URL } from '@env';
// import { version } from '../package.json';
// console.log('version:', version);
// console.log('__DEV__', __DEV__);

// const environment = process.env.NODE_ENV;
// console.log('environment:', environment);

// todo: move GestureHandlerRootView inwards (only wrapping AppNavigator) if that's how it's supposed to be
// todo: delete StatusBar component if unnecessary

const App = () => {
  const uploadLink = createUploadLink({
    uri: `${BASE_URL}/gql`,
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
