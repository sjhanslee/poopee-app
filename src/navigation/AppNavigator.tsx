import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeTabs from './HomeTabs';
import AdminStack from './AdminStack';
import { FloorGuideScreen, PlaceDeetsScreen, PlaceDetailsScreen, ViewImageScreen } from '@screens';
import { Icon } from '@atoms';
import routes from '@routes';
import {
  colors,
  fontColors,
  // STATUS_BAR_HEIGHT
} from '@constants';
import { getPlaceFullName } from '@utils';

// todo: remove comments

type RootStackParamList = {
  [routes.HOME_TABS]: undefined;
  [routes.PLACE_DETAILS]: {};
  [routes.FLOOR_GUIDE]: {};
  [routes.VIEW_IMAGE]: {};
  // Home: undefined;
  // Profile: { userId: string };
  // Feed: { sort: 'latest' | 'top' } | undefined;
};

const RootStack = createStackNavigator();
// const RootStack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <RootStack.Navigator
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
      <RootStack.Screen name={routes.HOME_TABS} component={HomeTabs} options={{ headerShown: false }} />
      <RootStack.Screen // ! delete???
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
      <RootStack.Screen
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
            title: placeName, // * this acts as backup to headerTitle
            // presentation: 'modal',
          };
        }}
      />
      <RootStack.Screen
        name={routes.FLOOR_GUIDE}
        component={FloorGuideScreen}
        options={{
          headerLeftLabelVisible: false,
        }}
      />
      <RootStack.Screen
        name={routes.VIEW_IMAGE}
        component={ViewImageScreen}
        options={{
          animationEnabled: false,
          headerTransparent: true,
          headerBackImage: () => (
            <Icon
              icon={'clear'}
              iconStyle={{
                margin: 12,
                tintColor: colors.WHITE,
              }}
            />
          ),
          headerLeftLabelVisible: false,
          // headerBackTitleVisible: false,
          headerLeftContainerStyle: {
            // borderColor: 'blue',
            // borderWidth: 1,
          },
          headerTitle: '',
          headerTintColor: fontColors.WHITE,
          // headerStyle: { borderColor: 'red', borderWidth: 5 },
        }}
      />
      <RootStack.Screen name={routes.ADMIN_STACK} component={AdminStack} options={{ headerShown: false }} />
    </RootStack.Navigator>
  );
};

export default AppNavigator;
