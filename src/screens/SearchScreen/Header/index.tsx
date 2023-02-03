import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, IconButton } from '@atoms';
import { colors, defaultStyles, fontColors, STATUS_BAR_HEIGHT } from '@constants';

// todo: find better component name -> TopBar? TopButtons? FloatingButtons?
// todo: change header to position: 'absolute' if toggling problem still arises (when toggling from 'list' to 'map', the header is briefly seen with position: 'relative' in MapContent)

const TEMP_COMMON_FILTERS = [
  { id: 1, name: 'open', onPress: () => console.log('Open pressed') },
  // { id: 2, name: 'opens_soon', onPress: () => console.log('Opens soon pressed') },
  { id: 3, name: 'free', onPress: () => console.log('Under $5') },
  { id: 4, name: 'accessible', onPress: () => console.log('Text 1') },
  { id: 5, name: 'men', onPress: () => console.log('Text 2') },
  { id: 6, name: 'women', onPress: () => console.log('Text 3') },
  { id: 7, name: 'unisex', onPress: () => console.log('Text 3') },
];

interface HeaderProps {
  isMapTab: boolean;
  toggleCurrentTab: () => void;
  toggleFilterModalVisibility: () => void;
}

const Header = ({ isMapTab, toggleCurrentTab, toggleFilterModalVisibility }: HeaderProps) => {
  return (
    <View style={[styles.default_header_wrapper, isMapTab ? styles.map_header_wrapper : styles.list_header_wrapper]}>
      <IconButton
        icon={isMapTab ? 'list' : 'map'}
        showColorChange
        onPress={toggleCurrentTab}
        buttonStyle={isMapTab && styles.button_floating}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_common_filter_buttons_content_wrapper}
        style={styles.horizontal_scrollable_common_filter_buttons_wrapper}
      >
        {TEMP_COMMON_FILTERS.map((filter) => {
          return (
            <Button
              key={filter.id}
              text={filter.name}
              buttonType={'outlined'}
              buttonSizeType={'small'}
              // buttonType={'floating'}
              onPress={filter.onPress}
              textStyle={styles.common_filter_button_text}
              buttonStyle={styles.common_filter_button}
            />
          );
        })}
      </ScrollView>
      <IconButton
        icon={'filter'}
        showColorChange
        onPress={toggleFilterModalVisibility}
        buttonStyle={isMapTab && styles.button_floating}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  default_header_wrapper: {
    flexDirection: 'row',
    paddingTop: STATUS_BAR_HEIGHT,
    paddingHorizontal: 8,
    paddingBottom: 8,
    // backgroundColor: 'orange',
  },
  map_header_wrapper: {
    // position: 'absolute', // todo: use this if headerTransparent from navigation.setOptions is unstable (these are also unstable when I checked on iPhone 7)
    // backgroundColor: 'transparent', // todo: use this if headerTransparent from navigation.setOptions is unstable (these are also unstable when I checked on iPhone 7)
  },
  list_header_wrapper: {
    backgroundColor: colors.PRIMARY,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },

  horizontal_scrollable_common_filter_buttons_wrapper: {
    marginHorizontal: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  horizontal_scrollable_common_filter_buttons_content_wrapper: {
    alignItems: 'center',
    // borderColor: 'green',
    // borderWidth: 1,
  },
  common_filter_button: {
    marginHorizontal: 4,
    backgroundColor: colors.BACKGROUND,
  },
  common_filter_button_text: {
    color: fontColors.SECONDARY,
  },
  button_floating: {
    ...defaultStyles.shadow_dark,
  },
});

export default Header;
