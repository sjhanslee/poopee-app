import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button } from '@atoms';
import { BottomButton } from '@molecules';
import { FullscreenModal } from '@organisms';
import { CategoriesInput, Category } from '@types';
import { colors } from '@constants';
import { useTranslation } from '@hooks';

// todo: REFACTOR
// todo: add popup modal with TextInput allowing user to type in specific category if 'other' is pressed

interface PlaceCategoriesModalProps {
  allCategories: Category[];
  initialSelectedCategories: CategoriesInput[];
  type: 'add_place' | 'filter'; // * where this component is being used
  visible: boolean;
  onClose: () => void;
  onDone: (selectedCategories: CategoriesInput[]) => void;
}

const PlaceCategoriesModal = ({
  allCategories,
  initialSelectedCategories,
  type,
  visible,
  onClose,
  onDone,
}: PlaceCategoriesModalProps) => {
  const { t } = useTranslation();

  const [selectedCategories, setSelectedCategories] = useState(initialSelectedCategories);
  // console.log('1️⃣PlaceCategoriesModal INIT_CAT:', JSON.stringify(initialSelectedCategories, null, 2));
  // console.log('2️⃣PlaceCategoriesModal SELE_CAT:', JSON.stringify(selectedCategories, null, 2));

  const expandAllCategoryContent = type === 'filter';

  // useEffect(() => {
  //   console.log('PlaceCategoriesModal MOUNT');
  //   return () => console.log('PlaceCategoriesModal UN_MOUNT');
  // }, []);

  const onPressGeneralCategory = (generalCategory: string) => {
    // console.log('onPressGeneralCategory:', generalCategory);
    if (type === 'add_place') {
      const isSelecting = selectedCategories.length === 0 || selectedCategories[0].generalCategory !== generalCategory;
      // console.log('isSelecting:', isSelecting);
      setSelectedCategories(isSelecting ? [{ generalCategory, specificCategories: [] }] : []);
    }
    if (type === 'filter') {
      // todo: rename 'isSelecting' -> it doesn't make sense here since part of the logic in 'deselecting' section is actually selecting (the last setSelectedCategories)
      const isSelecting = selectedCategories.every((category) => category.generalCategory !== generalCategory);
      // console.log('onPressGeneralCategory type === filter isSelecting:', isSelecting);
      if (isSelecting) {
        // * selecting
        setSelectedCategories((prevCategories) => {
          const newCategory = { generalCategory, specificCategories: [] };
          return [...prevCategories, newCategory];
        });
      } else {
        // * deselecting
        // todo: refactor!!
        const index = selectedCategories.findIndex((category) => category.generalCategory === generalCategory);
        const index2 = allCategories.findIndex((category) => category.name === generalCategory);
        if (
          selectedCategories[index].specificCategories.length === 0 ||
          selectedCategories[index].specificCategories.length === allCategories[index2].specificCategories.length
        ) {
          setSelectedCategories((prevCategories) => {
            return prevCategories.filter((category) => category.generalCategory !== generalCategory);
          });
        } else {
          // * (this is actually selecting, not deselecting)
          setSelectedCategories((prevCategories) => {
            const updatedCategories = [...prevCategories];
            updatedCategories[index] = { ...prevCategories[index], specificCategories: [] };
            return updatedCategories;
          }); // ✅ fixed
        }
      }
    }
  };

  const onPressSpecificCategory = (generalCategory: string, specificCategory: string) => {
    // console.log('onPressSpecificCategory:', generalCategory, specificCategory);
    if (type === 'add_place') {
      const isSelecting = selectedCategories[0].specificCategories[0] !== specificCategory;
      setSelectedCategories((prevCategories) => {
        return [{ ...prevCategories[0], specificCategories: isSelecting ? [specificCategory] : [] }];
      });
    }
    if (type === 'filter') {
      const generalCategoryIndex = selectedCategories.findIndex(
        (category) => category.generalCategory === generalCategory,
      );
      // console.log('generalCategoryIndex:', generalCategoryIndex);
      const isGeneralCategoryAlreadySelected = generalCategoryIndex !== -1;
      // console.log('isGeneralCategoryAlreadySelected:', isGeneralCategoryAlreadySelected);
      const specificCategories = selectedCategories[generalCategoryIndex]?.specificCategories;
      // console.log('specificCategories:', specificCategories?.length);
      // todo: refactor 'isSelecting' variable
      const isSelecting =
        !isGeneralCategoryAlreadySelected || // general category is not selected yet
        !(specificCategories.length === 0 || specificCategories.includes(specificCategory)); // general category is already selected but specific category is not selected
      // const isSelecting = !(
      //   isGeneralCategoryAlreadySelected &&
      //   (specificCategories.length === 0 || specificCategories.includes(specificCategory))
      // );
      // console.log('isSelecting:', isSelecting);
      if (isSelecting) {
        // * selecting
        if (isGeneralCategoryAlreadySelected) {
          // * general category has already been selected
          setSelectedCategories((prevCategories) => {
            const updatedCategories = [...prevCategories];
            const updatedSpecificCategories = [
              ...prevCategories[generalCategoryIndex].specificCategories,
              specificCategory,
            ];
            updatedCategories[generalCategoryIndex] = {
              ...prevCategories[generalCategoryIndex],
              specificCategories: updatedSpecificCategories,
            };
            // console.log('🥲1️⃣ updatedCategories:', JSON.stringify(updatedCategories, null, 2));
            return updatedCategories;
          }); // ✅ fixed
        } else {
          // * general category has not been selected yet
          setSelectedCategories((prevCategories) => {
            const updatedCategories = [...prevCategories];
            const newCategory = { generalCategory, specificCategories: [specificCategory] };
            updatedCategories.push(newCategory);
            // console.log('🥲2️⃣ updatedCategories:', JSON.stringify(updatedCategories, null, 2));
            return updatedCategories;
          }); // ✅
        }
      } else {
        // * deselecting
        // * specificCategories: [] -> add all specific categories except 1
        if (specificCategories.length === 0) {
          // console.log('deselecting');
          // todo: fix
          setSelectedCategories((prevCategories) => {
            const updatedCategories = [...prevCategories];
            const index = allCategories.findIndex((category) => category.name === generalCategory);
            // console.log('index:', index);
            const updatedSpecificCategories: string[] = [];
            allCategories[index].specificCategories.forEach((speCat) => {
              const isNotSelectedCategory = speCat.name !== specificCategory;
              if (isNotSelectedCategory) {
                updatedSpecificCategories.push(speCat.name);
              }
            });
            updatedCategories[generalCategoryIndex] = {
              ...prevCategories[generalCategoryIndex],
              specificCategories: updatedSpecificCategories,
            };
            // console.log('🥲4️⃣ updatedCategories:', JSON.stringify(updatedCategories, null, 2));
            return updatedCategories;
          }); // ✅ fixed
        }
        // * specificCategories: [..., specificCategory, ...] -> remove specificCategory from specificCategories
        else {
          const isOnlySelectedSpecificCategory =
            selectedCategories[generalCategoryIndex].specificCategories.length === 1;
          // console.log('isOnlySelectedSpecificCategory:', isOnlySelectedSpecificCategory);
          if (isOnlySelectedSpecificCategory) {
            // * is the last selected specific category -> delete general category object
            setSelectedCategories((prevCategories) => {
              const updatedCategories = prevCategories.filter(
                (category) => category.generalCategory !== generalCategory,
              );
              // console.log('🥲5️⃣ updatedCategories:', JSON.stringify(updatedCategories, null, 2));
              return updatedCategories;
            }); // ✅
          } else {
            // * there are two or more specific categories left -> delete specific category from specific categories array
            setSelectedCategories((prevCategories) => {
              const updatedCategories = [...prevCategories];
              const updatedSpecificCategories = prevCategories[generalCategoryIndex].specificCategories.filter(
                (speCat) => {
                  return speCat !== specificCategory;
                },
              );
              updatedCategories[generalCategoryIndex] = {
                ...prevCategories[generalCategoryIndex],
                specificCategories: updatedSpecificCategories,
              };
              // console.log('🥲6️⃣ updatedCategories:', JSON.stringify(updatedCategories, null, 2));
              return updatedCategories;
            }); // ✅ fixed
          }
        }
      }
    }
  };

  return (
    <FullscreenModal
      headerTitleText={t('place_categories_modal.categories')}
      isVisible={visible}
      headerRightButtonIcon={'clear'}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView contentContainerStyle={styles.vertical_scrollable_category_items_content_wrapper}>
        {allCategories.map((generalCategory, index) => {
          const { name, icon, specificCategories } = generalCategory;
          const generalCategoryIndex = selectedCategories.findIndex((category) => category.generalCategory === name);
          // todo: refactor allSpecificCategoriesSelected and isGeneralCategorySelected
          const allSpecificCategoriesSelected =
            selectedCategories[generalCategoryIndex]?.specificCategories.length === 0 ||
            selectedCategories[generalCategoryIndex]?.specificCategories.length === specificCategories.length;
          const isGeneralCategorySelected =
            type === 'add_place' ? generalCategoryIndex !== -1 : allSpecificCategoriesSelected;
          // console.log('isGeneralCategorySelected:', isGeneralCategorySelected);
          return (
            <View key={name}>
              <Button
                text={t(`place_general_categories.${name}`)}
                // iconLeft={icon} // ! temporarily commented out
                iconRight={isGeneralCategorySelected ? 'check' : undefined}
                buttonShapeType={'rectangle'}
                buttonSizeType={'large'}
                // theme={'white'}
                theme={isGeneralCategorySelected ? 'secondary' : 'white'} // ! delete
                // showDefaultIconColor // todo: uncomment line after finding right icons for each general category
                onPress={() => onPressGeneralCategory(name)}
                textStyle={styles.general_category_text}
                buttonStyle={[styles.general_category_button_wrapper, { borderTopWidth: index === 0 ? 5 : 0 }]}
              />
              {(expandAllCategoryContent || isGeneralCategorySelected) && (
                <View style={styles.specific_categories_wrapper}>
                  {specificCategories.map((specificCategory) => {
                    // todo: refactor isSpecificCategorySelected
                    const isSpecificCategorySelected =
                      type === 'add_place'
                        ? selectedCategories[0].specificCategories[0] === specificCategory.name
                        : selectedCategories[generalCategoryIndex]?.specificCategories.length === 0 ||
                          selectedCategories[generalCategoryIndex]?.specificCategories.includes(specificCategory.name);
                    // const isSpecificCategorySelected =
                    //   selectedCategories[generalCategoryIndex]?.specificCategories.length === 0 ||
                    //   selectedCategories[generalCategoryIndex]?.specificCategories.includes(specificCategory.name);
                    // console.log('isSpecificCategorySelected:', isSpecificCategorySelected);
                    return (
                      <Button
                        key={specificCategory.name}
                        text={t(`place_specific_categories.${specificCategory.name}`)}
                        iconLeft={isSpecificCategorySelected ? 'check_box_filled' : 'check_box_empty'} // todo: replace with green checkmark icon
                        buttonShapeType={'rectangle'}
                        buttonSizeType={'small'}
                        theme={'light_yellow'}
                        // theme={isSpecificCategorySelected ? 'secondary' : 'light_yellow'} // ! delete
                        // showDefaultIconColor
                        numberOfLines={2}
                        onPress={() => onPressSpecificCategory(generalCategory.name, specificCategory.name)}
                        textStyle={styles.specific_category_text}
                        buttonStyle={styles.specific_category_button_wrapper}
                      />
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      <BottomButton
        text={t('common.done')}
        isDisabled={
          type === 'add_place'
            ? selectedCategories.length === 0 ||
              JSON.stringify(selectedCategories) === JSON.stringify(initialSelectedCategories)
            : JSON.stringify(selectedCategories) === JSON.stringify(initialSelectedCategories)
        } // todo: refactor, bad code
        onPress={() => onDone(selectedCategories)}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_category_items_content_wrapper: {
    paddingVertical: 24,
    // borderColor: 'red',
    // borderWidth: 5,
  },

  general_category_button_wrapper: {
    justifyContent: 'flex-start',
    borderColor: colors.GRAY_LINE_1,
    borderBottomWidth: 5,
  },
  general_category_text: {
    marginRight: 8,
    // marginHorizontal: 8, // ! temporarily commented out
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
  specific_category_button_wrapper: {
    justifyContent: 'flex-start',
    width: '50%',
    // height: 72, // height of two lines of text (55 in iPhone 12 Pro with second biggest text size set in iPhone Settings) + paddingVertical (8 * 2 = 16), will have to change if font changes
    // height: 62, // height of two lines of text (44.3) + paddingVertical (8 * 2 = 16), will have to change if font changes
    minHeight: 62,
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

export default PlaceCategoriesModal;
