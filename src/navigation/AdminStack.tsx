import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AdminScreen, LoginScreen, PendingPlaceDetailsScreen, PlaceDeetsScreen } from '@screens';
import routes from '@routes';
import { colors } from '@constants';
import { getPlaceFullName } from '@utils';

// todo: remove comments

const Stack = createStackNavigator();

const AdminStack = () => {
  const isLoggedIn = false; // ! temp
  return (
    <Stack.Navigator
      screenOptions={{
        headerLeftLabelVisible: false,
        headerStyle: { backgroundColor: colors.PRIMARY },
        headerTintColor: colors.SECONDARY,
        headerTitleAlign: 'center', //for android
      }}
      // initialRouteName={routes.ADMIN}
      initialRouteName={isLoggedIn ? routes.ADMIN : routes.LOGIN}
    >
      <Stack.Screen name={routes.LOGIN} component={LoginScreen} />
      <Stack.Screen name={routes.ADMIN} component={AdminScreen} />
      <Stack.Screen // ! delete???
        name={routes.PENDING_PLACE_DETAILS}
        component={PendingPlaceDetailsScreen}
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
            // headerStyle: { borderColor: 'yellow', borderWidth: 5 },
            // headerTitleStyle: { borderColor: 'blue', borderWidth: 1 },
            // headerRightContainerStyle: { borderColor: 'purple', borderWidth: 1 },
            // headerBackgroundContainerStyle: { borderColor: 'orange', borderWidth: 5, paddingBottom: 200 },
            // cardStyle: { borderColor: 'green', borderWidth: 5 },

            // presentation: 'modal',
          };
        }}
      />
      <Stack.Screen
        name={routes.PLACE_DEETS}
        component={PlaceDeetsScreen}
        options={({ route }) => {
          // const { placeName } = route?.params;
          const { placeBasicInfo } = route?.params;
          const { name, areaName } = placeBasicInfo;
          const placeName = getPlaceFullName(name, areaName);
          return {
            headerLeftLabelVisible: false,
            headerTitle: placeName,
            //   headerTitle: (props) => <LogoTitle {...props} />,
            headerTransparent: true,
            title: placeName, // * this acts as backup to headerTitle
            // presentation: 'modal',
          };
        }}
      />
    </Stack.Navigator>
  );
};

export default AdminStack;
