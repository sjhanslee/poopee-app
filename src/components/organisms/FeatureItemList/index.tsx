import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Label } from '@atoms';
import { FeatureItem } from '@molecules';
import { colors } from '@constants';

// todo: delete component? It's not being used
// ! naming (FeatureItem is vague)

interface FeatureItemListProps {
  labelText: string;
  labelType?: 'label' | 'label_large';
  allFeatures: any[];
  // currentFeatures: string[] | string | null;
  currentFeatures?: string[];
  currentStatus?: string | null;
  canOnlySelectOne?: boolean;
  isViewOnly?: boolean;
  category?: string; // !
  onPressItem?: any;
  style?: any;
}

const FeatureItemList = ({
  labelText,
  labelType = 'label',
  allFeatures,
  currentFeatures,
  currentStatus,
  canOnlySelectOne = false,
  isViewOnly = false,
  category,
  onPressItem,
  style,
}: FeatureItemListProps) => {

  const isSelected = (name: string) => {
    if (canOnlySelectOne) {
      return currentStatus === name;
    }
    return currentFeatures?.includes(name);
  };

  // * if isViewOnly = true, onPress function won't be called
  const onPress = (name: string) => {
    if (category) {
      onPressItem(category, name);
    } else {
      onPressItem(name);
    }
  };

  return (
    <View style={[styles.label_and_feature_items_wrapper, style]}>
      <Label text={labelText} textType={labelType} wrapperStyle={styles.label_wrapper} />
      <View style={styles.feature_items_wrapper}>
        {allFeatures.map((feature) => {
          const { id, name } = feature;
          return (
            <Pressable key={id} disabled={isViewOnly} onPress={() => onPress(name)} style={styles.feature_item_wrapper}>
              <FeatureItem
                text={name}
                isSelected={isSelected(name)}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  label_and_feature_items_wrapper: {
    //
  },
  label_wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  feature_items_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  feature_item_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    paddingVertical: 9, // or 12
    paddingHorizontal: 16,
    borderColor: colors.GRAY_LINE_1,
    borderWidth: 1,
  },
});

export default FeatureItemList;
