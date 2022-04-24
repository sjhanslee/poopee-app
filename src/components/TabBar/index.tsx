import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import TabBarItem from '../TabBarItem';
import { colors, DEVICE_BOTTOM_INSET, DEVICE_WIDTH, isNewIOS } from '@constants';
import ImagePoopeeButton from '@images/poopee_button.png';

const TabBar = ({ state, descriptors, navigation }) => {
  // console.log('state:', JSON.stringify(state, null, 2));

  // ask other developers about this (if it's better to create a function once or if it's okay to create a function every iteration in map method)
  // const onPress = tabIndex => {
  //   const event = navigation.emit({
  //     type: "tabPress",
  //     target: state.routes[tabIndex].key,
  //     canPreventDefault: true,
  //   });

  //   const isFocused = state.index === tabIndex;

  //   if (!isFocused && !event.defaultPrevented) {
  //     // The `merge: true` option makes sure that the params inside the tab screen are preserved
  //     navigation.navigate({ name: state.routes[tabIndex].name, merge: true });
  //   }
  // };

  // const onLongPress = tabIndex => {
  //   navigation.emit({
  //     type: "tabLongPress",
  //     target: state.routes[tabIndex].key,
  //   });
  // };

  return (
    <View style={styles.tab_bar_wrapper}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        // console.log("options:", options);
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            // The `merge: true` option makes sure that the params inside the tab screen are preserved
            navigation.navigate({ name: route.name, merge: true });
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <View key={index} style={styles.tab_bar_item_pair_wrapper}>
            <TabBarItem
              isFocused={isFocused}
              focusedIcon={state.routes[index].params.focusedIcon}
              unfocusedIcon={state.routes[index].params.unfocusedIcon}
              label={label}
              options={options}
              onPress={onPress}
              onLongPress={onLongPress}
            />
            {index === 1 && <Image source={ImagePoopeeButton} style={styles.poopee_button} />}
          </View>
        );
      })}
    </View>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  tab_bar_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: isNewIOS ? DEVICE_BOTTOM_INSET + 45 : 49,
    paddingBottom: isNewIOS ? DEVICE_BOTTOM_INSET : 0,
    borderTopWidth: 0.5,
    borderTopColor: colors.LIGHT_GRAY,
    backgroundColor: colors.PRIMARY,
  },
  tab_bar_item_pair_wrapper: {
    flexDirection: 'row',
  },
  poopee_button: {
    width: DEVICE_WIDTH / 5,
    height: DEVICE_WIDTH / 5,
    bottom: 30,
  },
});
