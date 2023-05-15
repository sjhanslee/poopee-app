import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { LoginScreen, PendingPlaceDetailsScreen, SubmissionsScreen } from '@screens';
import routes from '@routes';
import { colors } from '@constants';
import { getPlaceFullName } from '@utils';

// todo: remove comments

const Stack = createStackNavigator();

const SubmissionsStack = () => {
  const isLoggedIn = false; // ! temp
  return (
    <Stack.Navigator
      screenOptions={{
        headerLeftLabelVisible: false,
        headerStyle: { backgroundColor: colors.PRIMARY },
        headerTintColor: colors.SECONDARY,
        headerTitleAlign: 'center', //for android
      }}
      // initialRouteName={routes.SUBMISSIONS}
      initialRouteName={isLoggedIn ? routes.SUBMISSIONS : routes.LOGIN}
    >
      <Stack.Screen name={routes.LOGIN} component={LoginScreen} />
      <Stack.Screen name={routes.SUBMISSIONS} component={SubmissionsScreen} />
      <Stack.Screen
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
    </Stack.Navigator>
  );
};

export default SubmissionsStack;

// <Stack.Navigator
//   screenOptions={{
//     // headerShown: false,
//     headerStyle: {
//       backgroundColor: colors.PRIMARY,
//       // shadowColor: "transparent", // to remove bottom border on header
//       // elevation: 0, // same but for android
//     },
//     headerTintColor: colors.SECONDARY,
//     headerTitleAlign: 'center', //for android
//     // safeAreaInsets: { top: STATUS_BAR_HEIGHT}, //better solution for android top buttons
//   }}
// >
//   <Stack.Screen name={routes.SUBMISSIONS} component={SubmissionsScreen} />
//   <Stack.Screen name={routes.PENDING_PLACE_DETAILS} component={PendingPlaceDetailsScreen} />
//   <Stack.Screen name={routes.PLACE_DETAILS} component={PlaceDetailsScreen} />
//   {/* <Stack.Screen name={routes.PLACE_DETAILS} component={PlaceDetailsScreen} /> */}
//   {/* <Stack.Screen name={routes.SETTINGS} component={SettingsScreen} /> */}
// </Stack.Navigator>
