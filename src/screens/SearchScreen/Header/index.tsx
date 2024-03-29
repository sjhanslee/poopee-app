import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@atoms';
import { ButtonFilterCategory, Filters, Gender, RestroomFeature, RestroomType } from '@types';
import { colors } from '@constants';
import { useTranslation } from '@hooks';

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
  showOpenPlacesOnly: boolean;
  showFreePlacesOnly: boolean;
  onPressTabButton: () => void;
  onPressOpen: () => void;
  onPressFree: () => void;
  onApplyFilter: (
    filterCategory: ButtonFilterCategory,
    selectedButton: Gender | RestroomType | RestroomFeature,
  ) => void;
  onPressFiltersButton: () => void;
  updateSelectedPlaceId: (id: string | null) => void;
}

const Header = ({
  initialFilters,
  isMapTab,
  showOpenPlacesOnly,
  showFreePlacesOnly,
  onPressTabButton,
  onPressOpen,
  onPressFree,
  onPressFiltersButton,
  onApplyFilter,
  updateSelectedPlaceId,
}: HeaderProps) => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  // console.log('Header initialFilters:', JSON.stringify(initialFilters, null, 2));
  // ! delete
  // const noFilters: boolean =
  //   !initialFilters.genders.length &&
  //   !initialFilters.restroomTypes.length &&
  //   !initialFilters.restroomFeatures.length &&
  //   !initialFilters.categories.length;

  const onPressButton = (func: any) => {
    // console.log('onPressButton:');
    updateSelectedPlaceId(null);
    func();
  };

  return (
    <View
      style={[
        styles.default_header_wrapper,
        isMapTab ? styles.map_header_wrapper : styles.list_header_wrapper,
        { paddingTop: insets.top }, // + 8 to match paddingBottom: 8
      ]}
    >
      {/* <IconButton
        icon={isMapTab ? 'list' : 'map'}
        //  buttonType={'text'}
        // theme={'secondary'}
        buttonType={isMapTab ? 'contained' : 'text'}
        theme={isMapTab ? 'primary' : 'secondary'}
        onPress={onPressTabButton}
      /> */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_common_filter_buttons_content_wrapper}
        style={styles.horizontal_scrollable_common_filter_buttons_wrapper}
      >
        <Button
          text={t('header.open')}
          // buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          theme={showOpenPlacesOnly ? 'secondary' : 'white'}
          // theme={(initialFilters.openStatuses.length === 1 && initialFilters.openStatuses.includes('open')) ? 'secondary' : 'light_yellow'}
          isFloating={isMapTab}
          hitSlop={{ top: 8, right: 4, bottom: 8, left: 8 }}
          onPress={() => onPressButton(onPressOpen)}
          // onPress={onPressOpen}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={t('common.free')}
          // buttonType={'outlined'}
          buttonSizeType={'small'}
          // buttonType={'floating'}
          theme={showFreePlacesOnly ? 'secondary' : 'white'}
          // theme={(initialFilters.budget[0] === 0 && initialFilters.budget[1] === 0) ? 'secondary' : 'light_yellow'}
          isFloating={isMapTab}
          hitSlop={{ top: 8, right: 4, bottom: 8, left: 4 }}
          onPress={() => onPressButton(onPressFree)}
          // onPress={onPressFree}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={t('header.accessible')}
          iconLeft={'toilet_accessible'}
          buttonSizeType={'small'}
          theme={initialFilters.restroomFeatures.includes('accessible') ? 'secondary' : 'white'}
          // isFloating // ! delete
          isFloating={isMapTab}
          hitSlop={{ top: 8, right: 4, bottom: 8, left: 4 }}
          onPress={() => onPressButton(() => onApplyFilter('restroomFeatures', 'accessible'))}
          // onPress={() => onApplyFilter('restroomFeatures', 'accessible')}
          buttonStyle={styles.common_filter_button}
        />
      </ScrollView>
      {!isMapTab && (
        <IconButton
          icon={'filter'}
          buttonType={'text'}
          theme={'secondary'}
          // buttonType={isMapTab ? 'contained' : 'text'}
          // theme={isMapTab && noFilters ? 'primary' : 'secondary'}
          hitSlop={{ top: 16, right: 8, bottom: 0, left: 0 }}
          onPress={onPressFiltersButton}
          pressableStyle={{ marginRight: 8 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  default_header_wrapper: {
    flexDirection: 'row',
    // paddingHorizontal: 8,
    // paddingRight: 8,
    // paddingBottom: 8,
    // backgroundColor: colors.PRIMARY, // todo: uncomment this line if keeping the header color PRIMARY for both map and list content
    // backgroundColor: 'orange',
  },
  map_header_wrapper: {
    // position: 'absolute', // todo: use this if headerTransparent from navigation.setOptions is unstable (these are also unstable when I checked on iPhone 7)
    // backgroundColor: 'transparent', // todo: use this if headerTransparent from navigation.setOptions is unstable (these are also unstable when I checked on iPhone 7)
  },
  list_header_wrapper: {
    backgroundColor: colors.PRIMARY,
    borderBottomColor: colors.LIGHTEST_GRAY,
    borderBottomWidth: 1,
  },

  horizontal_scrollable_common_filter_buttons_wrapper: {
    // marginHorizontal: 8,
    // marginRight: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  horizontal_scrollable_common_filter_buttons_content_wrapper: {
    alignItems: 'center',
    // paddingHorizontal: 4,
    // paddingVertical: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  common_filter_button: {
    marginHorizontal: 4,
    // backgroundColor: colors.BACKGROUND,
  },
});

export default Header;
