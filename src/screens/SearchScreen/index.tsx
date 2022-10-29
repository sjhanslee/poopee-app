import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { IconButton, Screen } from '@components';
import Header from './Header';
import MapContent from './MapContent';
import ListContent from './ListContent';
import FilterModal from './FilterModal';
import FormModal from './FormModal';
import { defaultStyles } from '@constants';

// todo: fix error: Failed prop type: Invalid props.style key `elevation` supplied to `Image`

interface SearchScreenProps {}

const SearchScreen = () => {
  const [currentTab, setCurrentTab] = useState<'map' | 'list'>('map');
  const [filters, setFilters] = useState([]);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);

  console.log('😍😍😍 currentTab: 😍😍😍', currentTab);

  useEffect(() => {
    setTimeout(() => {
      // setFilters(TEMP_FILTER_LIST);
      // setPlaces(PLACE_DATA.data);
    }, 1000);
    return () => console.log('SearchScreen UNMOUNT');
  }, []);

  const toggleCurrentTab = () => {
    setCurrentTab((prevTab) => (prevTab === 'map' ? 'list' : 'map'));
  };

  const toggleFilterModalVisibility = () => {
    setShowFilterModal((prevState) => !prevState);
  };

  const toggleFormModalVisibility = () => {
    setShowFormModal((prevState) => !prevState);
  };

  return (
    <View style={styles.screen_wrapper}>
      <Header
        isMapTab={currentTab === 'map'}
        toggleCurrentTab={toggleCurrentTab}
        toggleFilterModalVisibility={toggleFilterModalVisibility}
      />

      <MapContent isVisible={currentTab === 'map'} />
      <ListContent isVisible={currentTab === 'list'} />

      <IconButton icon={'add'} onPress={toggleFormModalVisibility} buttonStyle={styles.button_add_place} />

      {showFilterModal && <FilterModal isVisible={showFilterModal} onClose={toggleFilterModalVisibility} />}
      {showFormModal && <FormModal isVisible={showFormModal} onClose={toggleFormModalVisibility} />}
    </View>
  );
};

const styles = StyleSheet.create({
  screen_wrapper: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 10,
  },
  button_add_place: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    ...defaultStyles.shadow_dark,
  },
});

export default SearchScreen;
