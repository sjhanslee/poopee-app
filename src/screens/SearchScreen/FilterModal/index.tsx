import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Divider, Heading } from '@atoms';
import { BottomButton } from '@molecules';
import { FilterItemList, FullscreenModal } from '@organisms';
import { PlaceCategoriesModal } from '@templates';
import {
  ButtonFilterCategory,
  CategoriesInput,
  CommonSpecificCategory,
  Filters,
  Gender,
  RestroomFeature,
  RestroomType,
} from '@types';
import {
  TEMP_COMMON_CATEGORIES,
  TEMP_GENDERS,
  TEMP_GENERAL_CATEGORIES,
  TEMP_RESTROOM_FEATURES,
  TEMP_RESTROOM_TYPES,
  colors,
} from '@constants';
import { useToggle, useTranslation } from '@hooks';

// todo: only enable selecting one gender, one restroom type, one restroom feature - 3/25/2023
// todo: REFACTOR
// todo: rewrite setStates (updating state the incorrect way)
// todo: Heading + 'Any' Button + Buttons components are repetitive; create reusable component (organism)
// todo: apply flexWrap to buttons wrapper or add horizontal ScrollView

interface FilterModalProps {
  initialFilters: Filters;
  isVisible: boolean;
  onApply: (filters: Filters) => void;
  onClose: () => void;
}

const FilterModal = ({ initialFilters, isVisible, onApply, onClose }: FilterModalProps) => {
  const [showCategoriesModal, toggleCategoriesModal] = useToggle();
  const { t } = useTranslation();

  const [filters, setFilters] = useState<Filters>(initialFilters);

  const showingAnyGender: boolean = filters.genders.length === 0;
  const showingAnyRestroomType: boolean = filters.restroomTypes.length === 0;
  const showingAnyRestroomFeature: boolean = filters.restroomFeatures.length === 0;
  const showingAnyCategory: boolean = filters.categories.length === 0;
  const isPublicSelected = filters.categories.some((category) => category.generalCategory === 'public'); // todo: refactor line (if specificCategories is between [] and [...all], this should be false (ex. if 'public_restroom' is the only specificCategory selected, this should be false) )

  // console.log(
  //   '⭐️ FilterModal:',
  //   'INIT_FILTERS',
  //   JSON.stringify(initialFilters, null, 2),
  //   'FILTERS',
  //   JSON.stringify(filters, null, 2),
  // );

  // * BUTTON FILTERS (genders, restroomTypes, restroomFeatures)
  const resetButtonFilterCategory = (filterCategory: ButtonFilterCategory) => {
    setFilters((prevFilters) => ({ ...prevFilters, [filterCategory]: [] }));
  };

  const updateButtonFilterCategory = (
    filterCategory: ButtonFilterCategory,
    selectedButton: Gender | RestroomType | RestroomFeature,
  ) => {
    setFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };
      const prevFilterCategory: (Gender | RestroomType | RestroomFeature)[] = prevFilters[filterCategory];
      const isDeselecting = prevFilterCategory.includes(selectedButton);
      if (isDeselecting) {
        // * deselecting
        updatedFilters[filterCategory] = prevFilters[filterCategory].filter((button) => button !== selectedButton);
      } else {
        // * selecting
        // * can choose multiple
        // const updatedFilterCategory = [...prevFilters[filterCategory], selectedButton];
        // updatedFilters[filterCategory] = updatedFilterCategory;
        // * can choose one only
        updatedFilters[filterCategory] = [selectedButton];
      }
      return updatedFilters;
    });
  };

  const onPressFilterButton = (
    filterCategory: ButtonFilterCategory,
    selectedButton: 'any' | Gender | RestroomType | RestroomFeature,
  ) => {
    if (selectedButton === 'any') {
      // * 'any' is pressed
      switch (filterCategory) {
        // * if the 'any' button has already been selected prior to pressing 'any', return
        case 'genders':
          if (showingAnyGender) return;
          break;
        case 'restroomTypes':
          if (showingAnyRestroomType) return;
          break;
        case 'restroomFeatures':
          if (showingAnyRestroomFeature) return;
          break;
        default: // do nothing
          break;
      }
      // * reset filterCategory state to empty array
      resetButtonFilterCategory(filterCategory);
    } else {
      // * Gender | RestroomType | RestroomFeature is pressed
      updateButtonFilterCategory(filterCategory, selectedButton);
    }
  };

  // * CATEGORIES
  const onPressCategory = (
    selectedCategory: 'any' | 'public' | CommonSpecificCategory,
    generalCategory?: string, // * only for CommonSpecificCategory
  ) => {
    let isSelecting: boolean;
    switch (selectedCategory) {
      case 'any':
        isSelecting = !showingAnyCategory;
        if (isSelecting) {
          // * selecting
          setFilters((prevFilters) => {
            return { ...prevFilters, categories: [] };
          });
        }
        break;
      case 'public':
        isSelecting = !isPublicSelected;
        if (isSelecting) {
          // * selecting
          setFilters((prevFilters) => {
            return {
              ...prevFilters,
              categories: [...prevFilters.categories, { generalCategory: 'public', specificCategories: [] }],
            };
          });
        } else {
          // * deselecting
          setFilters((prevFilters) => {
            return { ...prevFilters, categories: prevFilters.categories.filter((c) => c.generalCategory !== 'public') };
          });
        }
        break;
      default: // CommonSpecificCategory
        // * index = general category index
        const index = filters.categories.findIndex((c) => c.generalCategory === generalCategory);
        // todo: refactor
        isSelecting = !filters.categories.some(
          (c) =>
            c.specificCategories.includes(selectedCategory) ||
            (c.generalCategory === generalCategory && c.specificCategories.length === 0),
        );
        if (isSelecting) {
          // * selecting
          setFilters((prevFilters) => {
            const updatedFilters = { ...prevFilters };
            if (index !== -1) {
              // * general category has already been selected
              const updatedSpecificCategories = [...prevFilters.categories[index].specificCategories, selectedCategory];
              updatedFilters.categories[index].specificCategories = updatedSpecificCategories;
            } else {
              // * general category has not been selected
              updatedFilters.categories = [
                ...prevFilters.categories,
                { generalCategory, specificCategories: [selectedCategory] },
              ];
            }
            return updatedFilters;
          });
        } else {
          // * deselecting
          const isOnlySelectedSpecificCategory = filters.categories[index].specificCategories.length === 1;
          if (isOnlySelectedSpecificCategory) {
            // * is the last selected specific category left -> delete general category object
            setFilters((prevFilters) => {
              const updatedCategories = prevFilters.categories.filter((c) => c.generalCategory !== generalCategory);
              return { ...prevFilters, categories: updatedCategories };
            });
          } else {
            // * there are two or more specific categories left -> delete specific category from specific categories array
            // todo: refactor (or delete if statement (but keep else statement content) if the 12 common category buttons in FiltersModal won't be needed)
            if (filters.categories[index].specificCategories.length === 0) {
              setFilters((prevFilters) => {
                const updatedFilters = { ...prevFilters };
                const updatedSpecificCategories: string[] = [];
                const generalCategoryIndex = TEMP_GENERAL_CATEGORIES.findIndex(
                  (category) => category.name === generalCategory,
                );
                TEMP_GENERAL_CATEGORIES[generalCategoryIndex].specificCategories.forEach((speCat) => {
                  const isNotSelectedCategory = speCat.name !== selectedCategory;
                  if (isNotSelectedCategory) {
                    updatedSpecificCategories.push(speCat.name);
                  }
                });
                updatedFilters.categories[index] = {
                  ...prevFilters.categories[index],
                  specificCategories: updatedSpecificCategories,
                };
                return updatedFilters;
              });
            } else {
              setFilters((prevFilters) => {
                const updatedFilters = { ...prevFilters };
                const updatedSpecificCategories = prevFilters.categories[index].specificCategories.filter(
                  (speCat) => speCat !== selectedCategory,
                );
                updatedFilters.categories[index].specificCategories = updatedSpecificCategories;
                return updatedFilters;
              });
            }
          }
        }
        break;
    }
  };

  const onPressViewAllButton = () => {
    toggleCategoriesModal(); // * show categories modal
  };

  const onPressDoneCategoriesModal = (selectedCategories: CategoriesInput[]) => {
    setFilters((prevFilters) => {
      return { ...prevFilters, categories: selectedCategories };
    });
    toggleCategoriesModal(); // * close categories modal
  };

  // * RESET
  const resetFilters = () => {
    setFilters({
      genders: [],
      restroomTypes: [],
      restroomFeatures: [],
      // categories: { generalCategory: [], specificCategory: [] }, // ! temp
      categories: [], // ! uncomment when ready
      // openStatuses: ['open', 'closed', 'opens_soon'],
      // categories: ['public', 'coffee_shop'],
      // minRating: 4,
      // budget: [0, 10], // todo: find out how to incorporate currencies with this
      // maxDistance: 400, // todo: find out how to incorporate measuring unit system with this
    });
  };

  const onReset = () => {
    resetFilters();
  };

  return (
    <FullscreenModal
      headerTitleText={''}
      isVisible={isVisible}
      headerLeftButtonText={t('common.reset')}
      headerRightButtonText={t('common.cancel')}
      onPressLeftHeaderButton={onReset}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <Heading text={t('filter_modal.gender')} textType="heading_small" style={styles.heading_wrapper} />
        <View style={styles.gender_buttons_wrapper}>
          {TEMP_GENDERS.map((filter) => {
            const { code, icon } = filter;
            return (
              <Button
                key={code}
                text={t(`common.${code}`)}
                iconLeft={icon}
                buttonSizeType={'small'}
                theme={!showingAnyGender && filters.genders.includes(code) ? 'secondary' : 'white'}
                showDefaultIconColor
                onPress={() => onPressFilterButton('genders', code)}
                buttonStyle={styles.gender_button}
              />
            );
          })}
        </View>
        <Divider thicknessLevel="line" style={styles.divider} />
        <View style={styles.categories_header_and_view_all_button_wrapper}>
          <Heading text={t('filter_modal.categories')} textType="heading_small" />
          <Button
            text={t('common.view_all')}
            iconRight={'chevron_right'}
            buttonType={'text'}
            onPress={onPressViewAllButton}
            buttonStyle={styles.button_view_all}
          />
        </View>
        <View style={styles.category_buttons_wrapper}>
          <Button
            text={t('filter_modal.any')}
            buttonSizeType={'small'}
            theme={showingAnyCategory ? 'secondary' : 'white'}
            hitSlop={{ top: 6, right: 8, bottom: 6, left: 8 }}
            onPress={() => onPressCategory('any')}
            buttonStyle={styles.rounded_button}
          />
          <Button
            text={t('place_general_categories.public')}
            buttonSizeType={'small'}
            theme={isPublicSelected ? 'secondary' : 'white'}
            hitSlop={{ top: 6, right: 8, bottom: 6, left: 8 }}
            onPress={() => onPressCategory('public')}
            buttonStyle={styles.rounded_button}
          />
          {TEMP_COMMON_CATEGORIES.map((commonCategory) => {
            const { generalCategory, specificCategory } = commonCategory;
            const isSelected = filters.categories.some(
              (c) =>
                c.specificCategories.includes(specificCategory) ||
                (c.generalCategory === generalCategory && c.specificCategories.length === 0),
            );
            return (
              <Button
                key={specificCategory}
                text={t(`place_specific_categories.${specificCategory}`)}
                buttonSizeType={'small'}
                theme={isSelected ? 'secondary' : 'white'}
                hitSlop={{ top: 6, right: 8, bottom: 6, left: 8 }}
                onPress={() => onPressCategory(specificCategory, generalCategory)}
                buttonStyle={styles.rounded_button}
              />
            );
          })}
        </View>
        <Divider thicknessLevel="line" style={styles.divider} />
        <FilterItemList
          filterCategory={'restroomFeatures'}
          allFilters={TEMP_RESTROOM_FEATURES}
          initialFilters={filters.restroomFeatures}
          showingAny={showingAnyRestroomFeature}
          onPressItem={onPressFilterButton}
        />
        <Divider thicknessLevel="line" style={styles.divider} />
        <FilterItemList
          filterCategory={'restroomTypes'}
          allFilters={TEMP_RESTROOM_TYPES}
          initialFilters={filters.restroomTypes}
          showingAny={showingAnyRestroomType}
          onPressItem={onPressFilterButton}
        />
      </ScrollView>

      <>
        {showCategoriesModal && (
          <PlaceCategoriesModal
            allCategories={TEMP_GENERAL_CATEGORIES}
            initialSelectedCategories={filters.categories}
            type={'filter'}
            visible={showCategoriesModal}
            onClose={toggleCategoriesModal}
            onDone={onPressDoneCategoriesModal}
          />
        )}
      </>

      <BottomButton text={t('common.apply')} isDisabled={false} onPress={() => onApply(filters)} />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {},
  vertical_scrollable_content_wrapper: {
    paddingVertical: 24,
  },

  heading_wrapper: {
    marginHorizontal: 16,
  },
  gender_buttons_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  gender_button: {
    marginTop: 12,
    marginHorizontal: 4,
  },

  divider: {
    marginVertical: 24,
    marginHorizontal: 16,
    backgroundColor: colors.GRAY_LINE_1,
  },

  categories_header_and_view_all_button_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16,
    marginBottom: 12,
  },
  rounded_button: {
    marginHorizontal: 8,
    marginBottom: 12,
  },
  category_buttons_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 8,
  },
  button_view_all: {
    alignSelf: 'flex-end',
  },
});

export default FilterModal;
