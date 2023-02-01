import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Heading, IconButton } from '@atoms';
import { TwoButtons } from '@molecules';
import { FeatureItemList, FullscreenModal } from '@organisms';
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
      // headerTitleText={'Filters'}
      isVisible={isVisible}
      headerLeftButtonText={'Reset'}
      // headerRightButtonIcon={'clear'}
      headerRightButtonText={'Cancel'}
      // onPressLeftHeaderButton={onPressReset}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView style={{ borderColor: 'black', borderWidth: 5 }}>
        <Heading text={'Show'} />
        <View style={styles.show_buttons_wrapper}>
          <Button text={'All'} buttonSizeType={'small'} />
          <Button text={'Open'} buttonSizeType={'small'} buttonStyle={styles.open_button} />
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
        <Button text={'See more'} iconRight={'chevron_right'} buttonStyle={styles.button_see_more} />
        {/* <Heading text={'Features'} /> */}
        <FeatureItemList labelText={'Features'} labelType={'label_large'} allFeatures={TEMP_FEATURES} />
        <Heading text={'Rating'} />
        <View style={{ flexDirection: 'row', justifyContent: 'center', borderColor: 'blue', borderWidth: 5 }}>
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
          <IconButton icon={'heart_empty'} iconSize={64} buttonStyle={{ padding: 0 }} />
        </View>
        <Heading text={'Budget'} />
        <Heading text={'Distance'} />
      </ScrollView>
      <Button text={'Apply'} buttonShapeType={'rounded_corners'} buttonStyle={styles.apply_button} />
      {/* <Button text={'Apply'} buttonShapeType={'rectangle'} buttonStyle={styles.apply_button} /> */}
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
  // ! naming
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
