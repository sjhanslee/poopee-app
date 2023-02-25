import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Icon, Label } from '@atoms';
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
                    const isSelectedSpecificCategory = category.specific === specificCategory.name;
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
});

export default CategorySelectionModal;
