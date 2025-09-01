import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@atoms';
import { ButtonFilterCategory, Filters, Gender, RestroomFeature, RestroomType } from '@types';
import { colors } from '@constants';
import { useTranslation } from '@hooks';

// todo: find better component name -> TopBar? TopButtons? FloatingButtons?
// todo: change header to position: 'absolute' if toggling problem still arises (when toggling from 'list' to 'map', the header is briefly seen with position: 'relative' in MapContent)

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

  const onPressButton = (func: any) => {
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
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scrollable_common_filter_buttons_content_wrapper}
        style={styles.horizontal_scrollable_common_filter_buttons_wrapper}
      >
        <Button
          text={t('header.open')}
          buttonSizeType={'small'}
          theme={showOpenPlacesOnly ? 'secondary' : 'white'}
          isFloating={isMapTab}
          hitSlop={{ top: 8, right: 4, bottom: 8, left: 8 }}
          onPress={() => onPressButton(onPressOpen)}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={t('common.free')}
          buttonSizeType={'small'}
          theme={showFreePlacesOnly ? 'secondary' : 'white'}
          isFloating={isMapTab}
          hitSlop={{ top: 8, right: 4, bottom: 8, left: 4 }}
          onPress={() => onPressButton(onPressFree)}
          buttonStyle={styles.common_filter_button}
        />
        <Button
          text={t('header.accessible')}
          iconLeft={'toilet_accessible'}
          buttonSizeType={'small'}
          theme={initialFilters.restroomFeatures.includes('accessible') ? 'secondary' : 'white'}
          isFloating={isMapTab}
          hitSlop={{ top: 8, right: 4, bottom: 8, left: 4 }}
          onPress={() => onPressButton(() => onApplyFilter('restroomFeatures', 'accessible'))}
          buttonStyle={styles.common_filter_button}
        />
      </ScrollView>
      {!isMapTab && (
        <IconButton
          icon={'filter'}
          buttonType={'text'}
          theme={'secondary'}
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
  },
  map_header_wrapper: {
  },
  list_header_wrapper: {
    backgroundColor: colors.PRIMARY,
    borderBottomColor: colors.LIGHTEST_GRAY,
    borderBottomWidth: 1,
  },

  horizontal_scrollable_common_filter_buttons_wrapper: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  horizontal_scrollable_common_filter_buttons_content_wrapper: {
    alignItems: 'center',
  },
  common_filter_button: {
    marginHorizontal: 4,
  },
});

export default Header;
