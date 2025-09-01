import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, StyleSheet, View } from 'react-native';
import { IconButton } from '@atoms';
import { TabBarItem } from '@molecules';
import { colors, defaultStyles, DEVICE_BOTTOM_INSET, DEVICE_WIDTH, isNewIos } from '@constants';
import { useToggle, useTranslation } from '@hooks';
import FormModal from '../../../screens/SearchScreen/FormModal'; // todo: fix route

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const TabBar = ({ state, descriptors, navigation }: TabBarProps) => {
  const { t } = useTranslation();
  const [showFormModal, toggleFormModal] = useToggle();

  const [formPlaceType, setFormPlaceType] = useState<'restroom_building' | 'place' | ''>('');

  const isCurrentlyOnSearchScreen = state.index === 0;
  const poopeeButtonVerticalAnimation = useRef(new Animated.Value(0)).current;
  const poopeeButtonOpacityAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isCurrentlyOnSearchScreen) {
      Animated.parallel([
        Animated.timing(poopeeButtonOpacityAnimation, {
          toValue: 1,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
        }),
        Animated.timing(poopeeButtonVerticalAnimation, {
          toValue: -30,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(poopeeButtonOpacityAnimation, {
          toValue: 0,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
        }),
        Animated.timing(poopeeButtonVerticalAnimation, {
          toValue: 50,
          useNativeDriver: true,
          duration: 500,
          delay: 200,
        }),
      ]).start();
    }
  }, [isCurrentlyOnSearchScreen]);

  useEffect(() => {
    poopeeButtonVerticalAnimation.addListener(() => {
      return;
    });
    poopeeButtonOpacityAnimation.addListener(() => {
      return;
    });
  }, []);

  // * FORM MODAL
  const onPressAddPlaceButton = () => {
    Alert.alert(
      t('search_screen.add_place_button_alert_title'), // ! temp text (Is it a public restroom?)
      t('search_screen.add_place_button_alert_subtitle'),
      [
        {
          text: t('search_screen.restroom_building'),
          onPress: () => onPressPlaceType('restroom_building'),
          style: 'default',
        }, // style works only on iOS
        { text: t('search_screen.place_with_restrooms'), onPress: () => onPressPlaceType('place'), style: 'default' }, // style works only on iOS
        { text: t('common.cancel'), style: 'cancel' }, // style works only on iOS
      ],
      {
        cancelable: true, // only Android
        onDismiss: () => Alert.alert('This alert was dismissed by tapping outside of the alert dialog.'), // only Android
      },
    );
  };

  // * when PUBLIC RESTROOM or PLACE is selected after pressing 'Add place button'
  const onPressPlaceType = (placeType: 'restroom_building' | 'place') => {
    // todo: find out why these two state updates are happening separately
    setFormPlaceType(placeType); // * set formPlaceType (this has to fire before toggleFormModal)
    toggleFormModal(); // * show form modal
  };

  const onPressCloseFormModal = () => {
    // todo: find out why these two state updates are happening separately
    toggleFormModal(); // * close form modal (this has to fire before setFormPlaceType)
    setFormPlaceType(''); // * initialize formPlaceType (not needed technically)
  };

  return (
    <View style={[styles.tab_bar_wrapper, isCurrentlyOnSearchScreen && { ...defaultStyles.shadow_dark }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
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
          </View>
        );
      })}

      <IconButton
        icon={'add'} //
        // isFloating
        theme={'light_yellow'}
        hitSlop={{ top: 4, right: 16, bottom: 16, left: 16 }}
        onPress={onPressAddPlaceButton}
        pressableStyle={styles.add_place_button}
      />

      {showFormModal && (
        <FormModal
          isRestroomBuilding={formPlaceType === 'restroom_building'}
          isVisible={showFormModal}
          onClose={onPressCloseFormModal}
        />
      )}
    </View>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  tab_bar_wrapper: {
    flexDirection: 'row',
    paddingBottom: isNewIos ? DEVICE_BOTTOM_INSET : 0,
    backgroundColor: colors.PRIMARY,
  },
  tab_bar_item_pair_wrapper: {
    flex: 1,
    flexDirection: 'row',
  },

  add_place_button: {
    position: 'absolute',
    top: 4,
    left: DEVICE_WIDTH / 2 - 24,
    borderRadius: 36,
  },
});