import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MenuStack from './MenuStack';
import { FavoritesScreen, SearchScreen, ListScreen, MapScreen } from '@screens';
import { TabBar } from '@components';
import routes from '@routes';
import { colors, fontColors } from '@constants';

const Tab = createBottomTabNavigator();

const HomeTabs = () => (
  <Tab.Navigator
    tabBar={(props) => <TabBar {...props} />}
    screenOptions={{ headerShown: false }}
    // initialRouteName={routes.MAP}
    // initialRouteName={routes.LIST}
    initialRouteName={routes.SEARCH}
  >
    <Tab.Screen
      name={routes.SEARCH}
      component={SearchScreen}
      initialParams={{ focusedIcon: 'map-search', unfocusedIcon: 'map-search-outline' }} // ! update
      options={{ tabBarAccessibilityLabel: 'Search', tabBarLabel: 'Search' }}
    />
    {/* <Tab.Screen
      name={routes.MAP}
      component={MapScreen}
      initialParams={{ focusedIcon: 'map-search', unfocusedIcon: 'map-search-outline' }}
      options={{ tabBarAccessibilityLabel: 'Map', tabBarLabel: 'Map' }}
    /> */}
    <Tab.Screen
      name={routes.LIST}
      component={ListScreen}
      initialParams={{ focusedIcon: 'view-list', unfocusedIcon: 'view-list-outline' }}
      options={{ tabBarAccessibilityLabel: 'List', tabBarLabel: 'List' }}
    />
    <Tab.Screen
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
    />
    <Tab.Screen
      name={routes.MENU_STACK}
      component={MenuStack}
      initialParams={{ focusedIcon: 'account-circle', unfocusedIcon: 'account-circle-outline' }}
      options={{ tabBarAccessibilityLabel: 'Menu', tabBarLabel: 'Menu' }}
    />
  </Tab.Navigator>
);

export default HomeTabs;
