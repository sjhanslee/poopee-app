import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeTabs from './HomeTabs';
import { FloorMapsScreen, PlaceDetailsScreen } from '@screens';
import routes from '@routes';
import {
  colors,
  fontColors,
  // STATUS_BAR_HEIGHT
} from '@constants';
import { getPlaceFullName } from '@utils';

// todo: remove comments

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        // headerMode: 'float', //might need this to change android
        // gestureResponseDistance: { vertical: 300 }, //default is 135
        gestureEnabled: true,
        // headerMode: 'float', // defaults to 'float' on ios, 'screen' on android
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
      <Stack.Screen name={routes.HOME_TABS} component={HomeTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name={routes.PLACE_DETAILS}
        component={PlaceDetailsScreen}
        options={({ route }) => {
          // const { placeName } = route?.params;
          const { placeBasicInfo } = route?.params;
          const { name, areaName } = placeBasicInfo;
          const placeName = getPlaceFullName(name, areaName);
          return {
            headerLeftLabelVisible: false,
            headerTitle: placeName,
            //   headerTitle: (props) => <LogoTitle {...props} />,
            title: placeName, // * this acts as backup to headerTitle
            // presentation: 'modal',
          };
        }}
      />
      <Stack.Screen name={routes.FLOOR_MAPS} component={FloorMapsScreen} options={{ headerLeftLabelVisible: false }} />
      {/* <Stack.Screen name={routes.VIEW_IMAGE} component={ViewImageScreen} /> */}
      {/* <Stack.Screen name={routes.FILTER} component={FilterScreen} /> */}
    </Stack.Navigator>
  );
};

export default AppNavigator;
