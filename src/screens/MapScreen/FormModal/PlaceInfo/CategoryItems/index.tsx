import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Label, Text } from '@components';
import CategoryItem from './CategoryItem';
import { fontColors } from '@constants';

// todo: delete 'deselecting a category' section if going to prevent user from deselecting
// todo (stretch): animate scrollView to selected category + make selected category visible when coming back to PlaceInfo screen

const TEMP_PLACE_GENERAL_CATEGORIES = [
  { id: 1, name: 'public', imageUrl: '' },
  { id: 2, name: 'food_and_drink', imageUrl: '' },
  { id: 3, name: 'shopping', imageUrl: '' },
  { id: 4, name: 'transportation', imageUrl: '' },
  { id: 5, name: 'arts_and_entertainment', imageUrl: '' },
  { id: 6, name: 'other', imageUrl: '' },
];

interface CategoryItemsProps {
  currentGeneralCategory: string;
  updatePlaceInfo: any;
  showPlaceCategoryErrorMessage: boolean;
  setShowPlaceCategoryErrorMessage: any;
}

const CategoryItems = ({
  currentGeneralCategory,
  updatePlaceInfo,
  showPlaceCategoryErrorMessage,
  setShowPlaceCategoryErrorMessage,
}: CategoryItemsProps) => {
  // console.log('⭐️⭐️⭐️ CategoryItems: ⭐️⭐️⭐️', currentGeneralCategory);

  const onPressItem = (name: string) => {
    // * selecting a category
    if (currentGeneralCategory !== name) {
      updatePlaceInfo('generalCategory', name);
      // * removing error message
      if (showPlaceCategoryErrorMessage) {
        setShowPlaceCategoryErrorMessage(false);
      }
    }
    // ! deselecting a category -> delete section if going to prevent user from deselecting
    // else {
    //   updatePlaceInfo('generalCategory', 0);
    //   setShowPlaceCategoryErrorMessage(true);
    // }
  };

  return (
    <View style={styles.category_items_wrapper}>
      <Label
        title={'Place category'}
        isRequiredField
        isRedText={showPlaceCategoryErrorMessage}
        wrapperStyle={styles.label_wrapper}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontal_scroll_view_content_wrapper}
        style={styles.horizontal_scroll_view_wrapper}
      >
        {TEMP_PLACE_GENERAL_CATEGORIES.map((category) => {
          const { id, name } = category;
          return (
            <Pressable key={id} onPress={() => onPressItem(name)} style={styles.category_item_wrapper}>
              <CategoryItem
                // key={id} // ! delete
                title={name}
                isSelected={currentGeneralCategory === name}
                // onPress={() => onPressItem(id)} // ! delete
              />
            </Pressable>
          );
        })}
      </ScrollView>
      {showPlaceCategoryErrorMessage && (
        <Text style={styles.error_message}>{'Please select a category for this place'}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  category_items_wrapper: {
    marginBottom: 24,
  },
  label_wrapper: {
    marginHorizontal: 16,
  },
  horizontal_scroll_view_wrapper: {
    flexGrow: 0, // ! not sure if best solution
  },
  horizontal_scroll_view_content_wrapper: {
    paddingHorizontal: 16, // ! change to 10 if there's too much white space (adds up to 16 with circular image having marginHorizontal of 6 (10 + 6 = 16))
  },
  category_item_wrapper: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingTop: 12,
  },
  error_message: {
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
  },
});

// export default memo(CategoryItems); // works but commenting out
export default CategoryItems;
