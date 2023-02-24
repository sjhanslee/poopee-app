import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Heading, IconButton } from '@atoms';
import { BottomButton, TwoButtons } from '@molecules';
import { FeatureItemList, FullscreenModal } from '@organisms';
import { Filters, Gender } from '@types';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

// todo: wip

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
  // const [filters, setFilters] = useState({
  //   genders: initialGenders,
  // });

  console.log(
    '⭐️ FilterModal:',
    'INIT_FILTERS',
    JSON.stringify(initialFilters, null, 2),
    'FILTERS',
    JSON.stringify(filters, null, 2),
  );

  const updateGenders = (selectedGender: Gender) => {
    console.log('FilterModal updateGenders:', selectedGender);
    setFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };
      const isDeselecting = prevFilters.genders.includes(selectedGender);
      console.log('FilterModal isDeselecting:', isDeselecting);
      if (isDeselecting) {
        updatedFilters.genders = prevFilters.genders.filter((gender) => gender !== selectedGender);
      } else {
        updatedFilters.genders.push(selectedGender);
      }
      console.log('FilterModal updatedFilters AFTER:', JSON.stringify(updatedFilters, null, 2));
      return updatedFilters;
    });
  };

  const onPressGenderButton = (selectedGender: Gender) => {
    updateGenders(selectedGender);
  };

  return (
    <FullscreenModal
      // headerTitleText={'Filters'}
      isVisible={isVisible}
      headerLeftButtonText={'Reset'}
      // headerRightButtonIcon={'clear'}
      headerRightButtonText={'Cancel'}
      // onPressLeftHeaderButton={onPressReset}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <Heading text={'Genders'} />
        <View style={styles.three_buttons_wrapper}>
          <Button
            text={'male'}
            buttonType={'outlined'}
            buttonSizeType={'small'}
            theme={filters.genders.includes('male') ? 'secondary' : 'white'}
            onPress={() => onPressGenderButton('male')}
          />
          <Button
            text={'female'}
            buttonType={'outlined'}
            buttonSizeType={'small'}
            theme={filters.genders.includes('female') ? 'secondary' : 'white'}
            onPress={() => onPressGenderButton('female')}
            buttonStyle={styles.three_buttons_middle_button}
          />
          <Button
            text={'unisex'}
            buttonType={'outlined'}
            buttonSizeType={'small'}
            theme={filters.genders.includes('unisex') ? 'secondary' : 'white'}
            onPress={() => onPressGenderButton('unisex')}
          />
        </View>
        {/* <Heading text={'Show'} />
        <View style={styles.three_buttons_wrapper}>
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
      {/* <TwoButtons
        leftButtonText={'Reset'}
        rightButtonText={'Apply'}
        // isLeftButtonHidden={currentStepIndex === 0}
        // isRightButtonDisabled={isButtonDisabled()}
        // onPressLeftButton={onPressLeftButton}
        // onPressRightButton={onPressRightButton}
      /> */}
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    borderColor: 'red',
    borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
    borderColor: 'blue',
    borderWidth: 5,
  },
  // ! naming
  three_buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderColor: 'red',
    borderWidth: 1,
  },
  three_buttons_middle_button: {
    marginHorizontal: 16,
  },
  category_buttons_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    borderColor: 'green',
    borderWidth: 5,
  },
  button: {
    marginBottom: 8,
  },
  button_see_more: {
    alignSelf: 'flex-end',
  },
});

export default FilterModal;
