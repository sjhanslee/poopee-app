import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, IconButton } from '@components';
import { colors, defaultStyles, fontColors, STATUS_BAR_HEIGHT } from '@constants';

// todo: find better component name -> TopBar? TopButtons? FloatingButtons?

const TEMP_POPULAR_FILTERS = [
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
        // buttonType={'outlined'}
        onPress={toggleCurrentTab}
        buttonStyle={isMapTab && styles.button_floating}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.popular_filter_buttons_scroll_view_content_wrapper}
        style={styles.popular_filter_buttons_scroll_view_wrapper}
      >
        {TEMP_POPULAR_FILTERS.map((filter) => {
          return (
            <Button
              key={filter.id}
              buttonType={'outlined'}
              // buttonType={'floating'}
              title={filter.name}
              onPress={filter.onPress}
              buttonStyle={styles.button_popular_filter}
              textStyle={styles.button_popular_filter_text}
            />
          );
        })}
      </ScrollView>
      <IconButton
        icon={'filter'}
        // buttonType={'outlined'}
        onPress={toggleFilterModalVisibility}
        buttonStyle={isMapTab && styles.button_floating}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  default_header_wrapper: {
    position: 'absolute',
    top: STATUS_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    // backgroundColor: 'orange',
    zIndex: 1,
  },
  map_header_wrapper: {
    backgroundColor: 'transparent',
  },
  list_header_wrapper: {
    backgroundColor: colors.PRIMARY,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 1,
  },
  button_floating: {
    ...defaultStyles.shadow_dark,
  },
  popular_filter_buttons_scroll_view_content_wrapper: {
    // borderColor: 'green',
    // borderWidth: 1,
  },
  popular_filter_buttons_scroll_view_wrapper: {
    marginHorizontal: 8,
    paddingVertical: 12,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  button_popular_filter: {
    marginHorizontal: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: colors.BACKGROUND,
  },
  button_popular_filter_text: {
    color: fontColors.SECONDARY,
  },
});

export default Header;
