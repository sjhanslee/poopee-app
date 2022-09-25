import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeTabs from './HomeTabs';
import AddPlaceStack from './AddPlaceStack';
import { DetailsScreen } from '@screens';
import routes from '@routes';
import {
  colors,
  fontColors,
  // STATUS_BAR_HEIGHT
} from '@constants';
// import { MapScreen } from '@screens';

// TODO: remove comments, move AddPlaceStack down

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        // headerMode: 'float', //might need this to change android
        // gestureResponseDistance: { vertical: 300 }, //default is 135
        gestureEnabled: true,
        headerStyle: {
          backgroundColor: colors.PRIMARY,
          // shadowColor: "transparent", // to remove bottom border on header
          // elevation: 0, // same but for android
        },
        headerTintColor: fontColors.SECONDARY,
        headerTitleAlign: 'center', //for android
        // safeAreaInsets: { top: STATUS_BAR_HEIGHT }, //better solution for android top buttons
      }}
    >
      <Stack.Screen name={routes.ADD_PLACE_STACK} component={AddPlaceStack} options={{ headerShown: false }} />
      {/* <Stack.Screen name={routes.MAP} component={MapScreen} options={{ headerShown: false }} /> */}
      <Stack.Screen name={routes.HOME_TABS} component={HomeTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name={routes.PLACE_DETAILS}
        component={DetailsScreen}
        // options={{ presentation: 'modal' }}
      />
      {/* <Stack.Screen name={routes.VIEW_IMAGE} component={ViewImageScreen} /> */}
      {/* <Stack.Screen name={routes.ADD_PLACE_STACK} component={AddPlaceStack} options={{ headerShown: false }} /> */}
      {/* <Stack.Screen name={routes.ADD_RESTROOM_1} component={AddRestroomScreen1} /> */}
      {/* <Stack.Screen name={routes.ADD_RESTROOM_2} component={AddRestroomScreen2} /> */}
      {/* <Stack.Screen name={routes.FILTER} component={FilterScreen} /> */}
    </Stack.Navigator>
  );
};

export default AppNavigator;
