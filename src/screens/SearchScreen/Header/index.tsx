import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, IconButton } from '@atoms';
import { ButtonFilterCategory, Filters, Gender, RestroomFeature, RestroomType } from '@types';
import { colors, defaultStyles, STATUS_BAR_HEIGHT } from '@constants';

// todo: find better component name -> TopBar? TopButtons? FloatingButtons?
// todo: change header to position: 'absolute' if toggling problem still arises (when toggling from 'list' to 'map', the header is briefly seen with position: 'relative' in MapContent)

// const TEMP_COMMON_FILTERS: any = [
//   { id: 1, name: 'open', onPress: () => console.log('Open pressed') },
//   // { id: 2, name: 'opens_soon', onPress: () => console.log('Opens soon pressed') },
//   { id: 3, name: 'free', onPress: () => console.log('Under $5') },
//   { id: 4, name: 'accessible', onPress: () => console.log('Text 1') },
// ];

interface HeaderProps {
  initialFilters: Filters;
  isMapTab: boolean;
  onPressTabButton: () => void;
  onApplyFilter: (
    filterCategory: ButtonFilterCategory,
    selectedButton: Gender | RestroomType | RestroomFeature,
  ) => void;
  onPressFiltersButton: () => void;
}

const Header = ({ initialFilters, isMapTab, onPressTabButton, onPressFiltersButton, onApplyFilter }: HeaderProps) => {
  // console.log('Header initialFilters:', JSON.stringify(initialFilters, null, 2));

  return (
    <View style={[styles.default_header_wrapper, isMapTab ? styles.map_header_wrapper : styles.list_header_wrapper]}>
      <IconButton icon={isMapTab ? 'list' : 'map'} onPress={onPressTabButton} />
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
          // onPress={() => onApplyFilter('openStatuses', ['open'])}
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
        /> */}
        {/* {TEMP_GENDERS.map((tempGender) => {
          const { gender, icon } = tempGender;
          return (
            <Button
              key={gender}
              text={gender}
              iconLeft={icon}
              buttonSizeType={'small'}
              theme={initialFilters.genders.includes(gender) ? 'secondary' : 'white'}
              showDefaultIconColor
              isFloating
              onPress={() => onApplyFilter('genders', gender)}
              buttonStyle={styles.common_filter_button}
            />
          );
        })} */}
        <Button
          text={'M'}
          iconLeft={'gender_male'}
          buttonSizeType={'small'}
          theme={initialFilters.genders.includes('male') ? 'secondary' : 'white'}
          showDefaultIconColor
          isFloating
          onPress={() => onApplyFilter('genders', 'male')}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={'W'}
          iconLeft={'gender_female'}
          buttonSizeType={'small'}
          theme={initialFilters.genders.includes('female') ? 'secondary' : 'white'}
          showDefaultIconColor
          isFloating
          onPress={() => onApplyFilter('genders', 'female')}
          buttonStyle={styles.common_filter_button}
        />
        {/* {TEMP_RESTROOM_FEATURES.map((restroomFeature) => {
            const { feature, icon } = restroomFeature;
            return (
              <Button
                key={feature}
                text={feature}
                iconLeft={icon}
                buttonSizeType={'small'}
                theme={initialFilters.restroomFeature.includes(feature) ? 'secondary' : 'white'}
                isFloating
                onPress={() => onApplyFilter('restroomFeature', feature)}
                buttonStyle={styles.common_filter_button}
              />
            );
          })} */}
        <Button
          text={'accessible'}
          iconLeft={'toilet_accessible'}
          buttonSizeType={'small'}
          theme={initialFilters.restroomFeature.includes('accessible') ? 'secondary' : 'white'}
          isFloating
          onPress={() => onApplyFilter('restroomFeature', 'accessible')}
          buttonStyle={styles.common_filter_button}
        />
      </ScrollView>
      <IconButton icon={'filter'} onPress={onPressFiltersButton} />
    </View>
  );
};

const styles = StyleSheet.create({
  default_header_wrapper: {
    flexDirection: 'row',
    paddingTop: STATUS_BAR_HEIGHT,
    paddingHorizontal: 8,
    paddingBottom: 8,
    backgroundColor: colors.PRIMARY,
    ...defaultStyles.shadow_dark,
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
});

export default Header;
