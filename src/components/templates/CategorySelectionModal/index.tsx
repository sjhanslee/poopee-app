import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button } from '@atoms';
import { BottomButton } from '@molecules';
import { FullscreenModal } from '@organisms';
import { colors, TEMP_GENERAL_CATEGORIES } from '@constants';

// todo: add popup modal with TextInput allowing user to type in specific category if 'other' is pressed

type CategorySelectionModalProps = {
  initialGeneralCategory: string; // todo: create PlaceGeneralCategory type
  initialSpecificCategory: string; // todo: create PlaceSpecificCategory type
  isVisible: boolean;
  onCancel: () => void;
  onDone: (generalCategory: string, specificCategory: string) => void;
};

const CategorySelectionModal = ({
  initialGeneralCategory,
  initialSpecificCategory,
  isVisible,
  onCancel,
  onDone,
}: CategorySelectionModalProps) => {
  const [category, setCategory] = useState({
    general: initialGeneralCategory,
    specific: initialSpecificCategory,
  });
  console.log(
    'INIT_GEN',
    initialGeneralCategory,
    'INIT_SPE',
    initialSpecificCategory,
    'category:',
    JSON.stringify(category, null, 2),
  );

  useEffect(() => {
    return () => console.log('UNMOUNT');
  }, []);

  const onPressGeneralCategoryItem = (selectedGeneralCategory: string) => {
    const isDeselecting = category.general === selectedGeneralCategory;
    console.log('onPressGeneralCategoryItem: isDeselecting', isDeselecting);
    setCategory({ general: isDeselecting ? '' : selectedGeneralCategory, specific: '' }); // * always deselecting specific category
  };

  // todo: refactor
  const onPressSpecificCategoryItem = (selectedSpecificCategory: string) => {
    const isDeselecting = category.specific === selectedSpecificCategory;
    console.log('onPressSpecificCategoryItem: isDeselecting', isDeselecting);
    setCategory((prevCategory) => ({ ...prevCategory, specific: isDeselecting ? '' : selectedSpecificCategory }));
  };

  const onPressDone = () => {
    console.log('onPressDone:');
    onDone(category.general, category.specific);
  };

  return (
    <FullscreenModal
      headerTitleText={'Place category'}
      isVisible={isVisible}
      headerRightButtonIcon={'clear'}
      onPressRightHeaderButton={onCancel}
      hasMarginTop
    >
      <ScrollView contentContainerStyle={styles.vertical_scrollable_category_items_content_wrapper}>
        {TEMP_GENERAL_CATEGORIES.map((generalCategory, index) => {
          const { name, icon, specificCategories } = generalCategory;
          const isSelectedGeneralCategory = category.general === name;
          return (
            <View key={name}>
              <Button
                text={name}
                iconLeft={icon}
                iconRight={isSelectedGeneralCategory ? 'check' : undefined}
                buttonShapeType={'rectangle'}
                theme={isSelectedGeneralCategory ? 'secondary' : 'light_yellow'}
                // showDefaultIconColor // todo: uncomment line after finding right icons for each general category
                onPress={() => onPressGeneralCategoryItem(name)}
                textStyle={styles.general_category_text}
                buttonStyle={[styles.general_category_button_wrapper, { borderTopWidth: index === 0 ? 5 : 0 }]}
              />
              {isSelectedGeneralCategory && (
                <View style={styles.specific_categories_wrapper}>
                  {specificCategories.map((specificCategory) => {
                    const isSelectedSpecificCategory = category.specific === specificCategory.name;
                    return (
                      <Button
                        key={specificCategory.name}
                        text={specificCategory.name}
                        iconLeft={isSelectedSpecificCategory ? 'check_box_filled' : 'check_box_blank'} // todo: replace with green checkmark icon
                        buttonShapeType={'rectangle'}
                        buttonSizeType={'small'}
                        theme={isSelectedSpecificCategory ? 'secondary' : 'light_yellow'}
                        // showDefaultIconColor
                        numberOfLines={2}
                        onPress={() => onPressSpecificCategoryItem(specificCategory.name)}
                        textStyle={styles.specific_category_text}
                        buttonStyle={styles.specific_category_button_wrapper}
                      />
                    );
                    // return ( // ! delete
                    //   <Pressable
                    //     key={specificCategory.name}
                    //     onPress={() => onPressSpecificCategoryItem(specificCategory.name)}
                    //     style={styles.specific_category_button_wrapper_1}
                    //   >
                    //     <Icon
                    //       icon={'gray_square'}
                    //       iconStyle={{ tintColor: isSelectedSpecificCategory ? colors.DANGER : null }} // ! null
                    //     />
                    //     <Label
                    //       text={specificCategory.name}
                    //       wrapperStyle={styles.specific_category_label_text_wrapper}
                    //     />
                    //   </Pressable>
                    // );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      <BottomButton
        text={'Done'}
        isDisabled={!category.general && !category.specific}
        // showErrorMessageOnPress={}
        onPress={onPressDone}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_category_items_content_wrapper: {
    paddingVertical: 24,
  },

  general_category_button_wrapper: {
    justifyContent: 'flex-start',
    borderColor: colors.GRAY_LINE_1,
    borderBottomWidth: 5,
  },
  general_category_text: {
    marginHorizontal: 8,
    // borderColor: 'purple',
    // borderWidth: 1,
  },

  specific_categories_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // borderColor: 'orange',
    // borderWidth: 5,
    borderBottomColor: colors.GRAY_LINE_1,
    borderBottomWidth: 5,
  },

  // ! delete
  // specific_category_button_wrapper_1: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   width: '50%',
  //   paddingVertical: 9,
  //   paddingHorizontal: 16,
  //   borderColor: colors.RED,
  //   // // borderColor: colors.GRAY_LINE_1,
  //   borderWidth: 1,
  // },
  // specific_category_icon: {},
  // specific_category_label_text_wrapper: {
  //   flex: 1,
  //   alignItems: 'center',
  //   // justifyContent: 'center',
  //   height: 44.3, // height of two lines of text, will have to change if font changes
  //   marginLeft: 16,
  //   borderColor: 'blue',
  //   borderWidth: 1,
  // },

  specific_category_button_wrapper: {
    justifyContent: 'flex-start',
    width: '50%',
    height: 62, // height of two lines of text (44.3) + paddingVertical (8 * 2 = 16), will have to change if font changes
    // height: 60.3, // height of two lines of text (44.3) + paddingVertical (8 * 2 = 16), will have to change if font changes
    paddingVertical: 8,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  specific_category_text: {
    flex: 1,
    textAlign: 'left',
    // borderColor: 'red',
    // borderWidth: 1,
  },
});

export default CategorySelectionModal;
