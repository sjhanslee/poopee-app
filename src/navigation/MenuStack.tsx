import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SubmissionsStack from './SubmissionsStack';
import {
  MenuScreen,
  //  SettingsScreen
} from '@screens';
import routes from '@routes';
import {
  colors,
  //  STATUS_BAR_HEIGHT
} from '@constants';

// todo: remove comments

const Stack = createStackNavigator();

const MenuStack = () => {
  return (
    <Stack.Navigator
      // initialRouteName={routes.SUBMISSIONS_STACK} // ! TEMP
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.PRIMARY,
          // shadowColor: "transparent", // to remove bottom border on header
          // elevation: 0, // same but for android
        },
        headerTintColor: colors.SECONDARY,
        headerTitleAlign: 'center', //for android
        // safeAreaInsets: { top: STATUS_BAR_HEIGHT}, //better solution for android top buttons
      }}
    >
      <Stack.Screen name={routes.MENU} component={MenuScreen} />
      {/* <Stack.Screen name={routes.SUBMISSIONS_STACK} component={SubmissionsStack} options={{ headerShown: false }} />  // ! delete */}
      {/* <Stack.Screen name={routes.SETTINGS} component={SettingsScreen} /> */}
    </Stack.Navigator>
  );
};

export default MenuStack;
