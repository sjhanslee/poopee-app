import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, Heading, IconButton, NewFeatureItems, TwoButtons } from '@components';
import { BOTTOM_INSET, defaultStyles } from '@constants';

// todo: wip

const TEMP_FEATURES = [
  { id: 1, name: 'accessible_toilet', icon: 'add' },
  { id: 2, name: 'baby_changing_station', icon: 'add' },
  { id: 3, name: 'private_room', icon: 'add' },
  { id: 4, name: 'bidet', icon: 'add' },
];

interface FilterModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const FilterModal = ({ isVisible, onClose }: FilterModalProps) => {
  console.log('⭐️ FilterModal:');

  return (
    <FullscreenModal
      // topBarTitle={'Filters'}
      isVisible={isVisible}
      leftHeaderButtonText={'Reset'}
      // rightHeaderButtonIcon={'clear'}
      rightHeaderButtonText={'Cancel'}
      // onPressLeftHeaderButton={onPressReset}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView style={{ borderColor: 'black', borderWidth: 5 }}>
        <Heading title={'Show'} />
        <View style={styles.show_buttons_wrapper}>
          <Button title={'All'} buttonSizeType={'small'} />
          <Button title={'Open'} buttonSizeType={'small'} buttonStyle={styles.open_button} />
          <Button title={'Opens soon'} buttonSizeType={'small'} />
        </View>
        <Heading title={'Categories'} />
        <View style={styles.category_buttons_wrapper}>
          <Button title={'all'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'public'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'coffee_shop'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'bar'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'restaurant'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'food_court'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'shopping_mall'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'department_store'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'grocery_store'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'bookstore'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'hotel'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'subway_station'} buttonSizeType={'small'} buttonStyle={styles.button} />
          <Button title={'other'} buttonSizeType={'small'} buttonStyle={styles.button} />
        </View>
        <Button title={'See more'} iconRight={'chevron_right'} buttonStyle={styles.button_see_more} />
        {/* <Heading title={'Features'} /> */}
        <NewFeatureItems label={'Features'} labelType={'label_large'} allFeatures={TEMP_FEATURES} />
        <Heading title={'Rating'} />
        <View style={{ flexDirection: 'row', justifyContent: 'center', borderColor: 'blue', borderWidth: 5 }}>
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
        </View>
        <Heading title={'Budget'} />
        <Heading title={'Distance'} />
      </ScrollView>
      <Button title={'Apply'} buttonShapeType={'rounded_corners'} buttonStyle={styles.apply_button} />
      {/* <Button title={'Apply'} buttonShapeType={'rectangle'} buttonStyle={styles.apply_button} /> */}
      {/* <TwoButtons
        titleLeftButton={'Reset'}
        titleRightButton={'Apply'}
        // isLeftButtonHidden={currentStepIndex === 0}
        // isRightButtonDisabled={isButtonDisabled()}
        // onPressLeftButton={onPressLeftButton}
        // onPressRightButton={onPressRightButton}
      /> */}
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  show_buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderColor: 'red',
    borderWidth: 1,
  },
  open_button: {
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
  apply_button: {
    // paddingBottom: BOTTOM_INSET, // BOTTOM_INSET + 16
    position: 'absolute',
    bottom: BOTTOM_INSET,
    right: 0,
    left: 0,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
});

export default FilterModal;
