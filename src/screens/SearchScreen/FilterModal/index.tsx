import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Heading, Text } from '@atoms';
import { BottomButton } from '@molecules';
import { FullscreenModal } from '@organisms';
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
  colors,
  TEMP_COMMON_CATEGORIES,
  TEMP_GENDERS,
  TEMP_GENERAL_CATEGORIES,
  TEMP_RESTROOM_FEATURES,
  TEMP_RESTROOM_TYPES,
} from '@constants';
import { useToggle } from '@hooks';

// todo: Heading + 'Any' Button + Buttons components are repetitive; create reusable component (organism)
// todo: apply flexWrap to buttons wrapper or add horizontal ScrollView

// const TEMP_FEATURES = [
//   { id: 1, name: 'accessible_toilet', icon: 'add' },
//   { id: 2, name: 'baby_changing_station', icon: 'add' },
//   { id: 3, name: 'private_room', icon: 'add' },
//   { id: 4, name: 'bidet', icon: 'add' },
// ];

interface FilterModalProps {
  initialFilters: Filters;
  isVisible: boolean;
  onApply: (filters: Filters) => void;
  onClose: () => void;
}

const FilterModal = ({ initialFilters, isVisible, onApply, onClose }: FilterModalProps) => {
  const [showCategoriesModal, toggleCategoriesModal] = useToggle();

  const [filters, setFilters] = useState<Filters>(initialFilters);

  const showingAnyGender: boolean = filters.genders.length === 0;
  const showingAnyRestroomType: boolean = filters.restroomType.length === 0;
  const showingAnyRestroomFeature: boolean = filters.restroomFeature.length === 0;
  const showingAnyCategory: boolean = filters.categories.length === 0;
  const isPublicSelected = filters.categories.some((category) => category.generalCategory === 'public');

  console.log(
    '⭐️ FilterModal:',
    'INIT_FILTERS',
    JSON.stringify(initialFilters, null, 2),
    'FILTERS',
    JSON.stringify(filters, null, 2),
  );

  // * BUTTON FILTERS (genders, restroomType, restroomFeature)
  const resetButtonFilterCategory = (filterCategory: ButtonFilterCategory) => {
    setFilters((prevFilters) => ({ ...prevFilters, [filterCategory]: [] }));
  };

  const updateButtonFilterCategory = (
    filterCategory: ButtonFilterCategory,
    selectedButton: Gender | RestroomType | RestroomFeature,
  ) => {
    // console.log('updateButtonFilterCategory:', filterCategory, selectedButton);
    setFilters((prevFilters) => {
      const updatedFilters = { ...prevFilters };
      const prevFilterCategory: (Gender | RestroomType | RestroomFeature)[] = prevFilters[filterCategory];
      const isDeselecting = prevFilterCategory.includes(selectedButton);
      // * deselecting
      if (isDeselecting) {
        updatedFilters[filterCategory] = prevFilters[filterCategory].filter((button) => button !== selectedButton);
      }
      // * selecting
      else {
        const updatedFilterCategory = [...updatedFilters[filterCategory], selectedButton];
        updatedFilters[filterCategory] = updatedFilterCategory;
      }
      return updatedFilters;
    });
  };

  const onPressFilterButton = (
    filterCategory: ButtonFilterCategory,
    selectedButton: 'any' | Gender | RestroomType | RestroomFeature,
  ) => {
    // * 'any' is pressed
    if (selectedButton === 'any') {
      // * if the 'any' button has already been selected prior to pressing 'any', return
      switch (filterCategory) {
        case 'genders':
          if (showingAnyGender) return;
          break;
        case 'restroomType':
          if (showingAnyRestroomType) return;
          break;
        case 'restroomFeature':
          if (showingAnyRestroomFeature) return;
          break;
        default: // do nothing
          break;
      }
      // * reset filterCategory state to empty array
      resetButtonFilterCategory(filterCategory);
    }
    // * Gender | RestroomType | RestroomFeature is pressed
    else {
      updateButtonFilterCategory(filterCategory, selectedButton);
    }
  };

  // * CATEGORIES
  const onPressCategory = (
    selectedCategory: 'any' | 'public' | CommonSpecificCategory,
    generalCategory?: string, // * only for CommonSpecificCategory
  ) => {
    console.log('onPressCategory:', selectedCategory, generalCategory);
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
              console.log('NJFDLJNFljsdnjlfnsdljfnljdnf');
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
                console.log('updatedSpecificCategories:', JSON.stringify(updatedSpecificCategories, null, 2));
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

  const onPressSeeMoreButton = () => {
    console.log('onPressSeeMoreButton:');
    toggleCategoriesModal(); // * show categories modal
  };

  const onPressDoneCategoriesModal = (selectedCategories: CategoriesInput[]) => {
    console.log('onPressDoneCategoriesModal:', JSON.stringify(selectedCategories, null, 2));
    setFilters((prevFilters) => {
      return { ...prevFilters, categories: selectedCategories };
    });
    toggleCategoriesModal(); // * close categories modal
  };

  // * RESET
  const resetFilters = () => {
    setFilters({
      genders: [],
      restroomType: [],
      restroomFeature: [],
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
      headerLeftButtonText={'Reset'}
      // headerRightButtonIcon={'clear'}
      headerRightButtonText={'Cancel'}
      onPressLeftHeaderButton={onReset}
      onPressRightHeaderButton={onClose}
      hasMarginTop
    >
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

      <ScrollView
        contentContainerStyle={styles.vertical_scrollable_content_wrapper}
        style={styles.vertical_scrollable_wrapper}
      >
        <Heading text={'Genders'} style={styles.heading_wrapper} />
        <View style={styles.buttons_wrapper}>
          <Button
            text={'any'}
            buttonShapeType={'rectangle'}
            buttonSizeType={'small'}
            theme={showingAnyGender ? 'secondary' : 'white'}
            isFloating
            onPress={() => onPressFilterButton('genders', 'any')}
          />
          {TEMP_GENDERS.map((tempGender) => {
            const { gender, icon } = tempGender;
            return (
              <Button
                key={gender}
                text={gender}
                iconLeft={icon}
                buttonShapeType={'rectangle'}
                buttonSizeType={'small'}
                theme={!showingAnyGender && filters.genders.includes(gender) ? 'secondary' : 'white'}
                showDefaultIconColor
                isFloating
                onPress={() => onPressFilterButton('genders', gender)}
              />
            );
          })}
        </View>

        <Heading text={'Restroom Types'} style={styles.heading_wrapper} />
        <View style={styles.buttons_wrapper}>
          <Button
            text={'any'}
            buttonShapeType={'rectangle'}
            buttonSizeType={'small'}
            theme={showingAnyRestroomType ? 'secondary' : 'white'}
            isFloating
            onPress={() => onPressFilterButton('restroomType', 'any')}
          />
          {TEMP_RESTROOM_TYPES.map((restroomType) => {
            return (
              <Button
                key={restroomType}
                text={restroomType}
                buttonShapeType={'rectangle'}
                buttonSizeType={'small'}
                theme={!showingAnyRestroomType && filters.restroomType.includes(restroomType) ? 'secondary' : 'white'}
                isFloating
                onPress={() => onPressFilterButton('restroomType', restroomType)}
              />
            );
          })}
        </View>

        <Heading text={'Restroom Features'} style={styles.heading_wrapper} />
        <View style={styles.buttons_wrapper}>
          <Button
            text={'any'}
            buttonShapeType={'rectangle'}
            buttonSizeType={'small'}
            theme={showingAnyRestroomFeature ? 'secondary' : 'white'}
            isFloating
            onPress={() => onPressFilterButton('restroomFeature', 'any')}
          />
          {TEMP_RESTROOM_FEATURES.map((restroomFeature) => {
            const { feature, icon } = restroomFeature;
            return (
              <Button
                key={feature}
                text={feature}
                iconLeft={icon}
                buttonShapeType={'rectangle'}
                buttonSizeType={'small'}
                theme={!showingAnyRestroomFeature && filters.restroomFeature.includes(feature) ? 'secondary' : 'white'}
                isFloating
                onPress={() => onPressFilterButton('restroomFeature', feature)}
              />
            );
          })}
        </View>

        {/* <Heading text={'Categories'} style={styles.heading_wrapper} />
        <View style={styles.buttons_wrapper}>
          <Button
            text={'see more'}
            buttonSizeType={'small'}
            // theme={showingAnyRestroomFeature ? 'secondary' : 'white'}
            isFloating
            onPress={onPressSeeMoreButton}
            buttonStyle={styles.rounded_button}
          />
        </View> */}

        <Heading text={'Categories'} style={styles.heading_wrapper} />
        <View style={styles.category_buttons_wrapper}>
          <Button
            text={'any'}
            buttonSizeType={'small'}
            theme={showingAnyCategory ? 'secondary' : 'white'}
            isFloating
            onPress={() => onPressCategory('any')}
            buttonStyle={styles.rounded_button}
          />
          <Button
            text={'public'}
            buttonSizeType={'small'}
            theme={isPublicSelected ? 'secondary' : 'white'}
            isFloating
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
                text={specificCategory}
                buttonSizeType={'small'}
                theme={isSelected ? 'secondary' : 'white'}
                isFloating
                onPress={() => onPressCategory(specificCategory, generalCategory)}
                buttonStyle={styles.rounded_button}
              />
            );
          })}
        </View>
        <Button
          text={'See more'}
          iconRight={'chevron_right'}
          buttonType={'text'}
          onPress={onPressSeeMoreButton}
          buttonStyle={styles.button_see_more}
        />

        {/* <Heading text={'Show'} />
        <View style={styles.buttons_wrapper}>
          <Button text={'All'} buttonSizeType={'small'} />
          <Button
            text={'Open'}
            buttonSizeType={'small'}
            // buttonStyle={styles.three_buttons_middle_button}
          />
          <Button text={'Opens soon'} buttonSizeType={'small'} />
        </View> */}
        {/* <Heading text={'Features'} />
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
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    // paddingVertical: 24,
    paddingBottom: 24,
    // borderColor: 'blue',
    // borderWidth: 5,
  },
  heading_wrapper: {
    marginTop: 24,
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  // ! naming
  buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    // flexWrap: 'wrap',
    // paddingHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  rounded_button: {
    marginHorizontal: 8,
    marginBottom: 12,
    // borderColor: 'green',
    // borderWidth: 1,
  },
  category_buttons_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 16,
    borderColor: 'green',
    borderWidth: 1,
  },
  // button: {
  //   marginBottom: 8,
  // },
  button_see_more: {
    alignSelf: 'flex-end',
  },
});

export default FilterModal;
