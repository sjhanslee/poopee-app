import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './navigation';

const App = () => {
  return (
    // <SafeAreaProvider>
    <NavigationContainer>
      <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} translucent />
      <AppNavigator />
    </NavigationContainer>
    // </SafeAreaProvider>
  );
};

export default App;
