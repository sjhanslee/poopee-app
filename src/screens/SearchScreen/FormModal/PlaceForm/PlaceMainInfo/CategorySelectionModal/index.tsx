import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Button, FullscreenModal, Icon, Label } from '@components';
import { BOTTOM_INSET, colors, defaultStyles } from '@constants';

// todo: add popup modal with TextInput allowing user to type in specific category if 'other' is pressed

const TEMP_GENERAL_CATEGORIES = [
  {
    name: 'public',
    icon: 'gray_square',
    specificCategories: [
      { name: 'community_center' },
      { name: 'public_library' },
      // { name: 'public_restroom' },
      { name: 'other' },
    ],
  },
  {
    name: 'food_and_drink',
    icon: 'gray_square',
    specificCategories: [
      { name: 'bakery' },
      { name: 'food_court' },
      { name: 'food_hall' },
      { name: 'restaurant' },
      { name: 'coffee_shop' },
      { name: 'juice_shop' },
      { name: 'bar' },
      { name: 'pub' },
      { name: 'other' },
    ],
  },
  {
    name: 'shopping',
    icon: 'gray_square',
    specificCategories: [
      { name: 'bookstore' },
      { name: 'candy_store' },
      { name: 'clothing_store' },
      { name: 'convenience_store' },
      { name: 'bodega' },
      { name: 'department_store' },
      { name: 'drugstore' },
      { name: 'electronics_store' },
      { name: 'grocery_store' },
      { name: 'home_decor_store' },
      { name: 'home_improvement_store' },
      { name: 'outdoor_retailer' },
      { name: 'shoe_store' },
      { name: 'shopping_mall' },
      { name: 'sporting_goods_store' },
      { name: 'toy_store' },
      { name: 'other' },
    ],
  },
  {
    name: 'transportation',
    icon: 'gray_square',
    specificCategories: [
      { name: 'bus_terminal' },
      { name: 'parking_garage' },
      { name: 'subway_station' },
      { name: 'train_station' },
      { name: 'other' },
    ],
  },
  {
    name: 'arts_and_entertainment',
    icon: 'gray_square',
    specificCategories: [
      { name: 'art_center' },
      { name: 'movie_theater' },
      { name: 'museum' },
      { name: 'theater' },
      { name: 'other' },
    ],
  },
  {
    name: 'other',
    icon: 'gray_square',
    specificCategories: [
      { name: 'commercial_building' },
      { name: 'educational_building' },
      { name: 'hotel' },
      { name: 'landmark' },
      { name: 'marketplace' },
      { name: 'other' },
    ],
  },
];

type CategorySelectionModalProps = {
  currentGeneralCategory: string;
  currentSpecificCategory: string;
  isVisible: boolean;
  toggleVisibility: () => void;
  updatePlaceInfo: (name: string, value: any) => void;
  setShowCategoryErrorMessage: (value: boolean) => void;
};

const CategorySelectionModal = ({
  currentGeneralCategory,
  currentSpecificCategory,
  isVisible,
  toggleVisibility,
  updatePlaceInfo,
  setShowCategoryErrorMessage,
}: CategorySelectionModalProps) => {
  const [selectedGeneralCategory, setSelectedGeneralCategory] = useState<string>(currentGeneralCategory); // ! not sure if good practice
  const [selectedSpecificCategory, setSelectedSpecificCategory] = useState<string>(currentSpecificCategory); // ! not sure if good practice

  // useEffect(() => {
  //   return () => console.log('UNMOUNT');
  // }, []);

  const onPressGeneralCategoryItem = (categoryName: string) => {
    // * deselect general category
    if (selectedGeneralCategory === categoryName) {
      setSelectedGeneralCategory('');
    }
    // * select general category
    else {
      setSelectedGeneralCategory(categoryName);
    }
    // * deselect specific category if there is one
    if (selectedSpecificCategory) {
      console.log('YES 🔥');
      setSelectedSpecificCategory('');
    }
  };

  const onPressSpecificCategoryItem = (categoryName: string) => {
    // * deselect specific category
    if (selectedSpecificCategory === categoryName) {
      setSelectedSpecificCategory('');
    }
    // * select specific category
    else {
      setSelectedSpecificCategory(categoryName);
    }
  };

  const onPressClose = () => {
    // todo: fix error message check logic
    if (!currentGeneralCategory && !currentSpecificCategory && !selectedGeneralCategory && !selectedSpecificCategory) {
      setShowCategoryErrorMessage(true);
    }
    toggleVisibility();
  };

  const onPressDone = () => {
    if (currentGeneralCategory !== selectedGeneralCategory) {
      updatePlaceInfo('generalCategory', selectedGeneralCategory);
    }
    if (currentSpecificCategory !== selectedSpecificCategory) {
      updatePlaceInfo('specificCategory', selectedSpecificCategory);
    }
    // todo: fix error message check logic
    if (!selectedGeneralCategory && !selectedSpecificCategory) {
      setShowCategoryErrorMessage(true);
    } else {
      setShowCategoryErrorMessage(false);
    }
    toggleVisibility();
  };

  return (
    <FullscreenModal
      headerTitleText={'Place category'}
      isVisible={isVisible}
      headerRightButtonIcon={'clear'}
      onPressRightHeaderButton={onPressClose}
      hasMarginTop
    >
      <ScrollView contentContainerStyle={styles.vertical_scrollable_category_items_content_wrapper}>
        {TEMP_GENERAL_CATEGORIES.map((generalCategory, index) => {
          const { name, icon, specificCategories } = generalCategory;
          const isSelectedGeneralCategory = selectedGeneralCategory === name;
          return (
            <View key={name}>
              <Pressable
                onPress={() => onPressGeneralCategoryItem(name)}
                style={[
                  styles.general_category_button_wrapper,
                  {
                    backgroundColor: isSelectedGeneralCategory ? colors.PRIMARY : null,
                    borderTopWidth: index === 0 ? 5 : 0,
                    borderBottomWidth: 5,
                    // borderBottomWidth: index === 5 ? 0 : 5,
                  }, // ! null causes warning
                ]}
              >
                <Icon
                  icon={icon}
                  iconStyle={[
                    styles.general_category_icon,
                    { tintColor: isSelectedGeneralCategory ? colors.SECONDARY : null }, // ! null
                  ]}
                />
                <Label text={name} textType={'label_large'} wrapperStyle={styles.general_category_label_text_wrapper} />
              </Pressable>
              {isSelectedGeneralCategory && (
                <View style={styles.specific_categories_wrapper}>
                  {specificCategories.map((specificCategory) => {
                    const isSelectedSpecificCategory = selectedSpecificCategory === specificCategory.name;
                    return (
                      <Pressable
                        key={specificCategory.name}
                        onPress={() => onPressSpecificCategoryItem(specificCategory.name)}
                        style={styles.specific_category_button_wrapper}
                      >
                        <Icon
                          icon={'gray_square'}
                          iconStyle={{ tintColor: isSelectedSpecificCategory ? colors.DANGER : null }} // ! null
                        />
                        <Label
                          text={specificCategory.name}
                          wrapperStyle={styles.specific_category_label_text_wrapper}
                        />
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      <Button
        text={'Done'}
        buttonShapeType={'rounded_corners'}
        isDisabled={
          // (currentGeneralCategory === selectedGeneralCategory &&
          //   currentSpecificCategory === selectedSpecificCategory) ||
          !selectedGeneralCategory && !selectedSpecificCategory
        }
        onPress={onPressDone}
        buttonStyle={styles.done_button_wrapper}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_category_items_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 51 + 24, // 51 is height of bottom button
  },
  general_category_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderColor: colors.GRAY_LINE_1,
    // borderTopWidth: 5,
    // borderBottomWidth: 5,
    // borderBottomWidth: index === 5 ? 0 : 5,
  },
  general_category_icon: {
    marginRight: 16,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  general_category_label_text_wrapper: {
    flex: 1,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  specific_categories_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // borderColor: 'orange',
    // borderWidth: 1,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 5,
  },
  specific_category_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    paddingVertical: 9,
    paddingHorizontal: 16,
    // borderColor: colors.RED,
    // // borderColor: colors.GRAY_LINE_1,
    // borderWidth: 1,
  },
  specific_category_icon: {},
  specific_category_label_text_wrapper: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
    height: 44.3, // height of two lines of text, will have to change if font changes
    marginLeft: 16,
  },
  done_button_wrapper: {
    position: 'absolute',
    right: 0,
    bottom: BOTTOM_INSET,
    left: 0,
    marginHorizontal: 16,
    ...defaultStyles.shadow_dark,
  },
});

export default CategorySelectionModal;
