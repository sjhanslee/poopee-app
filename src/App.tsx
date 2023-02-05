import React from 'react';
import { StatusBar } from 'react-native';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { createUploadLink } from 'apollo-upload-client';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation';
import { BASE_URL } from '@constants';

// todo: move GestureHandlerRootView inwards (only wrapping AppNavigator) if that's how it's supposed to be

const App = () => {
  const uploadLink = createUploadLink({
    uri: `${BASE_URL}/gql`,
    headers: {
      'apollo-require-preflight': true,
    },
  });

  const client = new ApolloClient({
    link: uploadLink,
    cache: new InMemoryCache(),
  });

  // client
  //   .query({
  //     query: gql`
  //       query GetLocations {
  //         locations {
  //           id
  //           name
  //           description
  //           photo
  //         }
  //       }
  //     `,
  //   })
  //   .then((result) => console.log('App result', JSON.stringify(result, null, 2)))
  //   .catch((error) => console.log('App error', error));

  return (
    <ApolloProvider client={client}>
      {/* <SafeAreaProvider> */}
      <GestureHandlerRootView
        style={{
          flex: 1,
          // borderColor: 'red',
          // borderWidth: 10,
        }}
      >
        <NavigationContainer>
          <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} translucent />
          <AppNavigator />
        </NavigationContainer>
      </GestureHandlerRootView>
      {/* </SafeAreaProvider> */}
    </ApolloProvider>
  );
};

export default App;
