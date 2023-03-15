import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Icon, Text } from '@atoms';
import { colors, DEVICE_WIDTH, fontColors, isNewIos } from '@constants';
// import { colors, defaultStyles } from '../config';

interface TabBarItemProps {
  isFocused: boolean;
  focusedIcon: any;
  unfocusedIcon: any;
  labelText: string;
  options: any;
  onPress: any;
  onLongPress: any;
}

const TabBarItem = ({
  isFocused,
  focusedIcon,
  unfocusedIcon,
  labelText,
  options,
  onPress,
  onLongPress,
}: TabBarItemProps) => {
  // console.log("TabBarItem rendered");
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.pressable_wrapper}
    >
      <Icon
        icon={'temp_square'}
        iconStyle={[styles.label_icon, { tintColor: isFocused ? colors.SECONDARY : colors.WHITE }]}
        // icon={isFocused ? 'temp_square' : 'add'}
        // iconStyle={styles.label_icon}
      />
      <Text style={styles.label_text}>{labelText}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable_wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // width: DEVICE_WIDTH / 5,
    paddingTop: 8,
    paddingHorizontal: 8,
    paddingBottom: isNewIos ? 0 : 8,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  label_icon: {
    marginBottom: 4,
    tintColor: colors.SECONDARY,
  },
  label_text: {
    color: fontColors.SECONDARY,
    fontSize: 13, // 12
    fontWeight: 'bold',
    // borderColor: 'black',
    // borderWidth: 1,
  },
});

// export default memo(TabBarItem); // works but commenting out
export default TabBarItem;
