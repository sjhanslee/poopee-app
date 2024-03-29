import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Heading, Label } from '@atoms';
import { ButtonFilterCategory, Gender, RestroomFeature, RestroomType } from '@types';
import { useTranslation } from '@hooks';
import { colors, fontColors } from '@constants';
import TempLoadingImage from '@images/rectangle_gray.png';
// import TempNoImage from '@images/poopee_logo.png';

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

  const getImages = (code: string) => {
    switch (code) {
      case 'shared':
        return 'https://pp-images-prod.s3.us-east-1.amazonaws.com/03%3A40%3A19.945Z-240884878.jpeg';
      // return 'https://pp-images-prod.s3.us-east-1.amazonaws.com/15%3A17%3A27.935Z-470066257.jpeg';
      case 'private':
        return 'https://pp-images-prod.s3.us-east-1.amazonaws.com/16%3A13%3A27.183Z-837622491.jpeg';
      case 'standard':
        return 'https://pp-images-prod.s3.us-east-1.amazonaws.com/16%3A25%3A47.558Z-837896992.jpeg';
      case 'accessible':
        return 'https://pp-images-prod.s3.us-east-1.amazonaws.com/16%3A25%3A47.600Z-178307292.jpeg';
      default: // do nothing
        return 'default text (this shouldnt show)';
    }
  };

  return (
    <>
      <Heading text={t(`filter_modal.${getHeading()}`)} textType="heading_small" style={styles.heading_wrapper} />
      <View style={styles.buttons_wrapper}>
        {allFilters.map((filter, index, array) => {
          const { code, icon } = filter;
          return (
            <Pressable
              key={code}
              onPress={() => onPressItem(filterCategory, code)}
              style={({ pressed }) => {
                return {
                  flex: 1,
                  alignItems: 'center',
                  marginRight: index === 0 ? 8 : 0,
                  backgroundColor: !showingAny && initialFilters.includes(code) ? colors.SECONDARY : colors.WHITE,
                  borderColor: !showingAny && initialFilters.includes(code) ? colors.SECONDARY : colors.BACKGROUND,
                  borderWidth: 4,
                  borderRadius: 25,
                  opacity: pressed ? 0.4 : 1,
                  overflow: 'hidden',
                };
              }}
            >
              <Image
                source={{ uri: getImages(code) }}
                defaultSource={TempLoadingImage}
                resizeMode={'cover'}
                style={styles.image}
              />
              <Label
                text={
                  code === 'private'
                    ? t('common.single_occupancy').charAt(0).toUpperCase() + t('common.single_occupancy').slice(1)
                    : t(`common.${code}`)
                }
                textType="label_small"
                color={!showingAny && initialFilters.includes(code) ? fontColors.PRIMARY : fontColors.DARK_GRAY}
                wrapperStyle={{ marginVertical: 12 }}
              />
            </Pressable>
          );
        })}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  heading_wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  buttons_wrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 16,
  },
  image: {
    width: '100%',
    height: 100,
  },

  any_button: {
    borderTopLeftRadius: 30,
    borderBottomLeftRadius: 30,
  },
});

export default FilterItemList;
