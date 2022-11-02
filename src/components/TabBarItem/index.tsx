import React, { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { DEVICE_WIDTH, fontColors } from '@constants';
// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { colors, defaultStyles } from '../config';

function TabBarItem({ isFocused, focusedIcon, unfocusedIcon, labelText, options, onPress, onLongPress }) {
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
      {/* <MaterialCommunityIcons
        name={isFocused ? focusedIcon : unfocusedIcon}
        size={20} // ideally need to find a way to use "size" prop from tabBarIcon
        color={colors.SECONDARY}
      /> */}
      <Text style={styles.label_text}>{labelText}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: DEVICE_WIDTH / 5,
  },
  label_text: {
    color: fontColors.SECONDARY,
    fontSize: 12,
    fontWeight: 'bold',
  },
});

// export default memo(TabBarItem); // works but commenting out
export default TabBarItem;
