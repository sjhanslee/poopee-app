import React from 'react';
import { useNavigationState } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabBar } from '@organisms';
import { SearchScreen } from '@screens';
import MenuStack from './MenuStack';
import routes from '@routes';

const Tab = createBottomTabNavigator();

const HomeTabs = () => {
  const state = useNavigationState((state) => state);
  const focusedScreenOrStack = state.routes[state.index].name;
  const screenIndexWithinStack: number | undefined = state.routes[state.index]?.state?.index;
  const isSubmissionsScreenFocused = focusedScreenOrStack === routes.SUBMISSIONS_STACK && screenIndexWithinStack === 1;
  // console.log('isSubmissionsScreenFocused:', isSubmissionsScreenFocused);

  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}
      initialRouteName={routes.SEARCH}
      // initialRouteName={routes.MENU_STACK}
    >
      <Tab.Screen
        name={routes.SEARCH}
        component={SearchScreen}
        initialParams={{ focusedIcon: 'map-search', unfocusedIcon: 'map-search-outline' }} // ! update
        options={{
          headerShown: true,
          // headerMode: 'float', // defaults to 'float' on ios, 'screen' on android
          tabBarAccessibilityLabel: 'Search',
          tabBarLabel: 'search', // * need to be all lowercase for translation
          unmountOnBlur: isSubmissionsScreenFocused, // * conditionally set this to true when user is in 'SubmissionsScreen'
        }}
      />
      {/* <Tab.Screen
      name={routes.TEMP}
      component={TempScreen}
      initialParams={{ focusedIcon: 'map-search', unfocusedIcon: 'map-search-outline' }} // ! update
      options={{ tabBarAccessibilityLabel: 'TEMP', tabBarLabel: 'TEMP' }}
    /> */}
      {/* <Tab.Screen
      name={routes.FAVORITES}
      component={FavoritesScreen}
      initialParams={{ focusedIcon: 'heart', unfocusedIcon: 'heart-outline' }}
      options={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.PRIMARY },
        headerTintColor: fontColors.SECONDARY,
        headerTitleAlign: 'center', // for android
        tabBarAccessibilityLabel: 'Favorites',
        tabBarLabel: 'Favorites',
      }}
    /> */}
      <Tab.Screen
        name={routes.MENU_STACK}
        component={MenuStack}
        initialParams={{ focusedIcon: 'account-circle', unfocusedIcon: 'account-circle-outline' }}
        options={{
          tabBarAccessibilityLabel: 'Menu',
          tabBarLabel: 'menu', // * need to be all lowercase for translation
        }}
      />
    </Tab.Navigator>
  );
};

export default HomeTabs;
