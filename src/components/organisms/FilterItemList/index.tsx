import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Heading } from '@atoms';
import { ButtonFilterCategory, Gender, RestroomFeature, RestroomType } from '@types';
import { useTranslation } from '@hooks';

// todo (after implementing useTranslations): change camelCase Heading text to snake_case ("<Heading text={filterCategory}")

interface FilterItemListProps {
  filterCategory: ButtonFilterCategory;
  allFilters: any[]; // * entire filter list
  initialFilters: any[]; // * currently selected filters
  showingAny: boolean;
  onPressItem: (
    filterCategory: ButtonFilterCategory,
    selectedButton: 'any' | Gender | RestroomType | RestroomFeature,
  ) => void;
}

const FilterItemList = ({
  filterCategory,
  allFilters,
  initialFilters,
  showingAny,
  onPressItem,
}: FilterItemListProps) => {
  const { t } = useTranslation();

  // todo: replace this with useTranslation
  const getHeading = () => {
    switch (filterCategory) {
      case 'genders':
        return 'gender';
      case 'restroomTypes':
        return 'restroom_type';
      case 'restroomFeatures':
        return 'restroom_feature';
      default: // do nothing
        return 'default text (this shouldnt show)';
    }
  };

  return (
    <>
      <Heading text={t(`filter_modal.${getHeading()}`)} style={styles.heading_wrapper} />
      <View style={styles.buttons_wrapper}>
        <Button
          text={t('filter_modal.any')}
          buttonShapeType={'rectangle'}
          buttonSizeType={'small'}
          theme={showingAny ? 'secondary' : 'white'}
          isFloating // ! delete
          onPress={() => onPressItem(filterCategory, 'any')}
          buttonStyle={styles.any_button}
          overlayStyle={styles.any_button}
        />
        {allFilters.map((filter, index, array) => {
          const { code, icon } = filter;
          const isLastFilter = index === array.length - 1;
          return (
            <Button
              key={code}
              text={t(`common.${code}`)}
              // text={t(`filter_modal.${code}`)}
              iconLeft={code === 'shared' || code === 'private' ? undefined : icon}
              // iconLeft={icon} // ! temporarily commented out
              buttonShapeType={'rectangle'}
              buttonSizeType={'small'}
              theme={!showingAny && initialFilters.includes(code) ? 'secondary' : 'white'}
              showDefaultIconColor={filterCategory === 'genders'}
              isFloating // ! delete
              onPress={() => onPressItem(filterCategory, code)}
              buttonStyle={isLastFilter && styles.last_button}
              overlayStyle={isLastFilter && styles.last_button}
            />
          );
        })}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  heading_wrapper: {
    marginTop: 24,
    marginHorizontal: 16,
    marginBottom: 12,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
  buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    // flexWrap: 'wrap',
    // paddingHorizontal: 16,
    // borderColor: 'red',
    // borderWidth: 1,
  },
  any_button: {
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
  },
  last_button: {
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
  },
});

export default FilterItemList;
