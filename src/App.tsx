import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation';
import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { createUploadLink } from 'apollo-upload-client';

const App = () => {
  const uploadLink = createUploadLink({
    uri: 'https://poopee-server.onrender.com/gql',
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
    // <SafeAreaProvider>
    <ApolloProvider client={client}>
      <NavigationContainer>
        <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} translucent />
        <AppNavigator />
      </NavigationContainer>
    </ApolloProvider>
    // </SafeAreaProvider>
  );
};

export default App;
