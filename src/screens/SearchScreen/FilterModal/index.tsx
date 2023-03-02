import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Heading } from '@atoms';
import { BottomButton } from '@molecules';
import { FullscreenModal } from '@organisms';
import { Filters, Gender } from '@types';
import { TEMP_GENDERS } from '@constants';

const TEMP_FEATURES = [
  { id: 1, name: 'accessible_toilet', icon: 'add' },
  { id: 2, name: 'baby_changing_station', icon: 'add' },
  { id: 3, name: 'private_room', icon: 'add' },
  { id: 4, name: 'bidet', icon: 'add' },
];

interface FilterModalProps {
  initialFilters: Filters;
  isVisible: boolean;
  onApply: (filters: Filters) => void;
  onClose: () => void;
}

const FilterModal = ({ initialFilters, isVisible, onApply, onClose }: FilterModalProps) => {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  // const allGendersSelected: boolean = TEMP_GENDERS.every((gender) => filters.genders.includes(gender));; // ! temp commented out
  const allGendersSelected: boolean = filters.genders.length === 0; // ! testing

  console.log(
    '⭐️ FilterModal:',
    'INIT_FILTERS',
    JSON.stringify(initialFilters, null, 2),
    'FILTERS',
    JSON.stringify(filters, null, 2),
  );

  // * GENDERS
  const addAllGenders = () => {
    // setFilters((prevFilters) => ({ ...prevFilters, genders: ['male', 'female', 'unisex'] })); // ! temp commented out
    setFilters((prevFilters) => ({ ...prevFilters, genders: [] })); // ! testing
  };

  const updateGenders = (selectedGender: Gender) => {
    // console.log('updateGenders: LINE_1');
    setFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };
      const isDeselecting = prevFilters.genders.includes(selectedGender);
      // console.log('updateGenders isDeselecting:', isDeselecting);
      // * deselecting
      if (isDeselecting) {
        updatedFilters.genders = prevFilters.genders.filter((gender) => gender !== selectedGender);
        return updatedFilters;
      }
      // * selecting
      // * if two genders have already been selected, set filters back to empty array
      const twoPreviouslySelectedGenders = filters.genders.length === 2;
      // console.log('updateGenders twoPreviouslySelectedGenders:', twoPreviouslySelectedGenders);
      if (twoPreviouslySelectedGenders) {
        updatedFilters.genders = [];
      } else {
        const updatedGenders = [...updatedFilters.genders, selectedGender];
        updatedFilters.genders = updatedGenders;
        // updatedFilters.genders.push(selectedGender);
      }
      return updatedFilters;
    });
  };

  const onPressGenderButton = (selectedGender: Gender | 'all') => {
    // * 'all' is pressed
    if (selectedGender === 'all') {
      // * if all genders have already been selected prior to pressing 'all', return
      if (allGendersSelected) return;
      // // * add all genders to filters.genders state // ! temp commented out
      // * add all genders to filters.genders state (update filters.genders state to empty array) // ! testing
      addAllGenders();
    }
    // * 'male', 'female', or 'unisex' is pressed
    else {
      updateGenders(selectedGender);
    }
  };

  // * RESET
  const resetFilters = () => {
    setFilters({
      // genders: ['male', 'female', 'unisex'],
      genders: [],
      // features: ['standard', 'accessible'],
      // openStatuses: ['open', 'closed', 'opens_soon'],
      // categories: ['public', 'coffee_shop'],
      // minRating: 4,
      // budget: [0, 10], // todo: find out how to incorporate currencies with this
      // maxDistance: 400, // todo: find out how to incorporate measuring unit system with this
    });
  };

  const onReset = () => {
    resetFilters();
    // Alert.alert('Reset filters', 'You sure?', [
    //   { text: 'Reset', onPress: resetFilters },
    //   { text: 'Cancel', style: 'cancel' },
    // ]);
  };

  return (
    <FullscreenModal
      headerTitleText={''}
      isVisible={isVisible}
      headerLeftButtonText={'Reset'}
      // headerRightButtonIcon={'clear'}
      headerRightButtonText={'Cancel'}
      onPressLeftHeaderButton={onReset}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <Heading text={'Genders'} style={styles.heading_wrapper} />
        <View style={styles.buttons_wrapper}>
          <Button
            text={'all'}
            buttonSizeType={'small'}
            theme={allGendersSelected ? 'secondary' : 'white'}
            isFloating
            onPress={() => onPressGenderButton('all')}
            buttonStyle={styles.button}
          />
          {TEMP_GENDERS.map((gender) => {
            return (
              <Button
                key={gender}
                text={gender}
                buttonSizeType={'small'}
                theme={!allGendersSelected && filters.genders.includes(gender) ? 'secondary' : 'white'}
                isFloating
                onPress={() => onPressGenderButton(gender)}
                buttonStyle={styles.button}
              />
            );
          })}
        </View>
        {/* <Heading text={'Show'} />
        <View style={styles.buttons_wrapper}>
          <Button text={'All'} buttonSizeType={'small'} />
          <Button text={'Open'} buttonSizeType={'small'} buttonStyle={styles.three_buttons_middle_button} />
          <Button text={'Opens soon'} buttonSizeType={'small'} />
        </View>
        <Heading text={'Categories'} />
        <View style={styles.category_buttons_wrapper}>
          <Button text={'all'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'public'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'coffee_shop'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'bar'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'restaurant'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'food_court'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'shopping_mall'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'department_store'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'grocery_store'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'bookstore'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'hotel'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'subway_station'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button text={'other'} buttonSizeType={'small'} buttonStyle={styles.button} />
        </View>
        <Button text={'See more'} iconRight={'chevron_right'} buttonStyle={styles.button_see_more} /> */}
        {/* <Heading text={'Features'} /> */}
        {/* <FeatureItemList labelText={'Features'} labelType={'label_large'} allFeatures={TEMP_FEATURES} />
        <Heading text={'Rating'} />
        <View style={{ flexDirection: 'row', justifyContent: 'center', borderColor: 'blue', borderWidth: 5 }}>
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
        </View>
        <Heading text={'Budget'} />
        <Heading text={'Distance'} /> */}
      </ScrollView>
      <BottomButton
        text={'Apply'}
        //
        isDisabled={false}
        onPress={() => onApply(filters)}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  heading_wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  // ! naming
  buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  button: {
    marginHorizontal: 8,
  },
  category_buttons_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    borderColor: 'green',
    borderWidth: 5,
  },
  // button: {
  //   marginBottom: 8,
  // },
  button_see_more: {
    alignSelf: 'flex-end',
  },
});

export default FilterModal;
