import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AddPlaceInfoScreen } from '@screens';
import routes from '@routes';
import {
  colors,
  //  STATUS_BAR_HEIGHT
} from '@constants';

// todo: remove comments

const Stack = createStackNavigator();

const AddPlaceStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerBackTitleVisible: false,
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
      <Stack.Screen
        name={routes.ADD_PLACE_INFO}
        component={AddPlaceInfoScreen}
        options={{ headerTitle: 'Place Info' }}
      />
    </Stack.Navigator>
  );
};

export default AddPlaceStack;
