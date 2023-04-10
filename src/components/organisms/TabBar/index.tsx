import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Config from 'react-native-config';
import { Text } from '@atoms';
import { TabBarItem } from '@molecules';
import { colors, defaultStyles, DEVICE_BOTTOM_INSET, DEVICE_WIDTH, isNewIos } from '@constants';
import routes from '@routes';
// import ImagePoopeeButton from '@images/poopee_button.png';

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const TabBar = ({ state, descriptors, navigation }: TabBarProps) => {
  const isCurrentlyOnSearchScreen = state.index === 0;
  const poopeeButtonVerticalAnimation = useRef(new Animated.Value(0)).current;
  const poopeeButtonOpacityAnimation = useRef(new Animated.Value(0)).current;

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

  useEffect(() => {
    // console.log('useEffect isCurrentlyOnSearchScreen', isCurrentlyOnSearchScreen);
    if (isCurrentlyOnSearchScreen) {
      Animated.parallel([
        Animated.timing(poopeeButtonOpacityAnimation, {
          toValue: 1,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
          // easing: Easing.out(Easing.ease),
        }),
        Animated.timing(poopeeButtonVerticalAnimation, {
          toValue: -30,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
          // easing: Easing.out(Easing.ease),
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(poopeeButtonOpacityAnimation, {
          toValue: 0,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
          // easing: Easing.out(Easing.ease),
        }),
        Animated.timing(poopeeButtonVerticalAnimation, {
          toValue: 50,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
          // easing: Easing.out(Easing.ease),
        }),
      ]).start();
    }
  }, [isCurrentlyOnSearchScreen]);

  return (
    <View style={styles.tab_bar_wrapper}>
      {state.routes.map((route, index) => {
        // console.log('route.name', route.name);
        const { options } = descriptors[route.key];
        // console.log("options:", options);
        const labelText =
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
              labelText={labelText}
              options={options}
              onPress={onPress}
              onLongPress={onLongPress}
            />
            {index === 0 && Config.ENV === 'staging' && (
              <View
                pointerEvents={'none'}
                style={{
                  position: 'absolute',
                  top: 20,
                  left: DEVICE_WIDTH / 2 - 35,
                  alignItems: 'center',
                  justifyContent: 'center',
                  // borderColor: 'red',
                  // borderWidth: 1,
                }}
              >
                <Text style={{ color: 'red' }}>{Config.ENV.toUpperCase()}</Text>
              </View>
            )}
            {/* {index === 1 && (
              <Animated.Image
                // source={ImagePoopeeButton}
                style={[
                  styles.poopee_button,
                  {
                    transform: [{ translateY: poopeeButtonVerticalAnimation }],
                    opacity: poopeeButtonOpacityAnimation,
                  },
                ]}
              />
            )} */}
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
    // justifyContent: 'space-between', // ! delete
    // height: isNewIos ? DEVICE_BOTTOM_INSET + 45 : 49, // ! delete
    paddingBottom: isNewIos ? DEVICE_BOTTOM_INSET : 0,
    backgroundColor: colors.PRIMARY,
    // borderTopWidth: 0.5,
    // borderTopColor: colors.LIGHT_GRAY,
    ...defaultStyles.shadow_dark, // ! choose between border and shadow
    // borderColor: 'green',
    // borderWidth: 1,
  },
  tab_bar_item_pair_wrapper: {
    flex: 1,
    flexDirection: 'row',
    // justifyContent: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  poopee_button: {
    width: DEVICE_WIDTH / 5,
    height: DEVICE_WIDTH / 5,
    ...defaultStyles.shadow_dark,
  },
});

// const risingFontAnimation = useRef(new Animated.Value(0)).current
// const iconAnimation = useRef(new Animated.Value(0)).current
// const opacityAnimation = useRef(new Animated.Value(0)).current

// const upwardAnimation = {
//   transform: [
//     {
//       translateY: risingFontAnimation.interpolate({
//         inputRange: [0, 1],
//         outputRange: [0, -45],
//       }),
//     },
//   ],
// }

// const upAndDownAnimationIcon = {
//   transform: [
//     {
//       translateY: iconAnimation,
//     },
//   ],
// }

// const fadeInAnimationBackground = {
//   opacity: opacityAnimation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0.1, 0.8],
//   }),
// }

// const fadeInAnimationIcon = {
//   opacity: opacityAnimation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0.05, 1],
//   }),
// }

// const fadeInAnimation = {
//   opacity: opacityAnimation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0.5, 1],
//   }),
// }

// useEffect(() => {
//   Animated.parallel([
//     Animated.timing(risingFontAnimation, {
//       toValue: 1,
//       useNativeDriver: true,
//       duration: 500,
//       delay: 200,
//       easing: Easing.out(Easing.ease),
//     }),
//     Animated.timing(opacityAnimation, {
//       toValue: 1,
//       useNativeDriver: true,
//       duration: 500,
//       delay: 200,
//       easing: Easing.out(Easing.ease),
//     }),
//     Animated.timing(iconAnimation, {
//       toValue: -100,
//       useNativeDriver: true,
//       duration: 500,
//       delay: 200,
//       easing: Easing.out(Easing.ease),
//     }),
//   ]).start(() => {
//     Animated.timing(iconAnimation, {
//       toValue: -74,
//       useNativeDriver: true,
//       duration: 1000,
//       delay: 600,
//       easing: Easing.out(Easing.ease),
//     }).start(() => {
//       Animated.timing(opacityAnimation, {
//         toValue: -2,
//         useNativeDriver: true,
//         duration: 400,
//         delay: 600,
//       }).start()
//     })
//   })
// }, [risingFontAnimation, opacityAnimation, iconAnimation])
