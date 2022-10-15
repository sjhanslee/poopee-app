import React, { forwardRef, memo, useEffect, useImperativeHandle, useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { Label, Text } from '@components';
import CategoryItem from './CategoryItem';
import { fontColors } from '@constants';

// todo: delete 'deselecting a category' section if going to prevent user from deselecting
// todo (stretch): animate scrollView to selected category + make selected category visible when coming back to PlaceInfo screen

const TEMP_PLACE_CATEGORIES = [
  { id: 1, title: 'Public', imageUrl: '' },
  { id: 2, title: 'Food & Drink', imageUrl: '' },
  { id: 3, title: 'Shopping', imageUrl: '' },
  { id: 4, title: 'Transportation', imageUrl: '' },
  { id: 5, title: 'Arts & Entertainment', imageUrl: '' },
  { id: 6, title: 'Other', imageUrl: '' },
];

export type CategoryItemsHandle = {
  value: number;
  getValue: () => number;
};

interface CategoryItemsProps {
  currentState: any;
}

const CategoryItems = forwardRef<CategoryItemsHandle, CategoryItemsProps>(
  ({ currentState }: CategoryItemsProps, ref) => {
    const [selectedCategoryId, setSelectedCategoryId] = useState(0);
    const [isErrorMessageVisible, setIsErrorMessageVisible] = useState(false); // boolean
    console.log('⭐️ CategoryItems:');

    useEffect(() => {
      setSelectedCategoryId(currentState);
    }, []);

    // todo: look more into this
    useImperativeHandle(ref, () => {
      return {
        value: selectedCategoryId,
        getValue: () => selectedCategoryId,
      };
    });

    const onPressItem = (id: number) => {
      console.log('onPressItem id:', id);
      // * selecting a category
      if (selectedCategoryId !== id) {
        setSelectedCategoryId(id);
        // * removing error message
        if (isErrorMessageVisible) {
          setIsErrorMessageVisible(false);
        }
      }
      // ! deselecting a category -> delete section if going to prevent user from deselecting
      else {
        setSelectedCategoryId(0);
        setIsErrorMessageVisible(true);
      }
    };

    return (
      <>
        <Label
          title={'Place category'}
          textType={isErrorMessageVisible ? 'label_red' : 'label'}
          isRequiredField
          marginBottom={0} // marginBottom={12}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontal_place_categories_scroll_view_content_wrapper}
          style={styles.horizontal_place_categories_scroll_view_wrapper}
        >
          {TEMP_PLACE_CATEGORIES.map((category) => {
            const { id, title } = category;
            return (
              <Pressable key={id} onPress={() => onPressItem(id)} style={styles.category_item_wrapper}>
                <CategoryItem
                  // key={id} // ! delete
                  title={title}
                  isSelected={selectedCategoryId === id}
                  // onPress={() => onPressItem(id)} // ! delete
                />
              </Pressable>
            );
          })}
        </ScrollView>
        <Text style={styles.place_category_error_message}>
          {isErrorMessageVisible ? 'Please select a category for this place' : ''}
        </Text>
      </>
    );
  },
);

const styles = StyleSheet.create({
  horizontal_place_categories_scroll_view_wrapper: {
    flexGrow: 0, // ! not sure if best solution
    // backgroundColor: 'orange',
  },
  horizontal_place_categories_scroll_view_content_wrapper: {
    paddingHorizontal: 16, // ! change to 10 if there's too much white space (adds up to 16 with circular image having marginHorizontal of 6 (10 + 6 = 16))
    // backgroundColor: 'pink',
    // borderColor: 'black',
    // borderWidth: 5,
  },
  category_item_wrapper: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    // paddingVertical: 12,
    paddingTop: 12,
    // borderColor: 'red',
    // borderWidth: 5,
  },
  place_category_error_message: {
    height: 36, // in order to keep consistent bottom margin of 40 from bottom border of form field
    marginTop: 4,
    marginHorizontal: 16,
    color: fontColors.RED,
    // borderColor: 'green',
    // borderWidth: 1,
  },
});

// export default CategoryItems;
export default memo(CategoryItems);
