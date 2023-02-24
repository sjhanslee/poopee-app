import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, IconButton } from '@atoms';
import { Filters, Gender } from '@types';
import { colors, defaultStyles, fontColors, STATUS_BAR_HEIGHT, TEMP_GENDERS } from '@constants';

// todo: find better component name -> TopBar? TopButtons? FloatingButtons?
// todo: change header to position: 'absolute' if toggling problem still arises (when toggling from 'list' to 'map', the header is briefly seen with position: 'relative' in MapContent)

const TEMP_COMMON_FILTERS: any = [
  { id: 1, name: 'open', onPress: () => console.log('Open pressed') },
  // { id: 2, name: 'opens_soon', onPress: () => console.log('Opens soon pressed') },
  { id: 3, name: 'free', onPress: () => console.log('Under $5') },
  { id: 4, name: 'accessible', onPress: () => console.log('Text 1') },
];

interface HeaderProps {
  initialFilters: Filters;
  isMapTab: boolean;
  toggleCurrentTab: () => void;
  toggleFilterModalVisibility: () => void;
  onApplyGender: (gender: Gender) => void;
}

const Header = ({
  initialFilters,
  isMapTab,
  toggleCurrentTab,
  toggleFilterModalVisibility,
  onApplyGender,
}: HeaderProps) => {
  console.log('Header initialFilters:', JSON.stringify(initialFilters, null, 2));

  // const allGendersSelected: boolean = TEMP_GENDERS.every((gender) => initialFilters.genders.includes(gender));

  return (
    <View style={[styles.default_header_wrapper, isMapTab ? styles.map_header_wrapper : styles.list_header_wrapper]}>
      <IconButton
        icon={isMapTab ? 'list' : 'map'}
        onPress={toggleCurrentTab}
        buttonStyle={isMapTab && styles.button_floating}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_common_filter_buttons_content_wrapper}
        style={styles.horizontal_scrollable_common_filter_buttons_wrapper}
      >
        {/* <Button
          text={'open_only'}
          buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          // theme={(initialFilters.openStatuses.length === 1 && initialFilters.openStatuses.includes('open')) ? 'secondary' : 'light_yellow'}
          // onPress={() => onApplyOpenStatus(['open'])}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={'free'}
          buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          // theme={(initialFilters.budget[0] === 0 && initialFilters.budget[1] === 0) ? 'secondary' : 'light_yellow'}
          // onPress={() => onApplyBudget([0, 0])} // !
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={'accessible'}
          buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          // theme={(initialFilters.features.length === 1 && initialFilters.features[0] === 'accessible') ? 'secondary' : 'light_yellow'}
          // onPress={() => onApplyFeature('accessible')}
          buttonStyle={styles.common_filter_button}
        /> */}
        <Button
          text={'male'}
          buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          theme={initialFilters.genders.includes('male') ? 'secondary' : 'light_yellow'}
          onPress={() => onApplyGender('male')}
          // onPress={filter.onPress}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={'female'}
          buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          theme={initialFilters.genders.includes('female') ? 'secondary' : 'light_yellow'}
          onPress={() => onApplyGender('female')}
          // onPress={filter.onPress}
          buttonStyle={styles.common_filter_button}
        />
        {/* {TEMP_GENDERS.map((gender) => {
          return (
            <Button
              key={gender}
              text={gender}
              buttonType={'outlined'}
              buttonSizeType={'small'}
              // buttonType={'floating'}
              theme={initialFilters.genders.includes(gender) ? 'secondary' : 'light_yellow'}
              onPress={() => onApplyGender(gender)}
              // onPress={filter.onPress}
              buttonStyle={styles.common_filter_button}
            />
          );
        })} */}
      </ScrollView>
      <IconButton
        icon={'filter'}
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
    // backgroundColor: colors.BACKGROUND,
  },
  button_floating: {
    ...defaultStyles.shadow_dark,
  },
});

export default Header;
