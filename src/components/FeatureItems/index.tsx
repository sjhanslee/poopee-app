import React, { forwardRef, memo, useEffect, useImperativeHandle, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Label from '../Label';
import FeatureItem from '../FeatureItem';
import { colors } from '@constants';

export type FeatureItemsHandle = {
  value: string | string[];
  getValue: () => string | string[];
};

type FeatureItemsProps = {
  label: string;
  canOnlySelectOne?: boolean;
  features: any[];
  currentState: any;
  hasMarginTop?: boolean; // ! not sure if good practice to have margin props
};

const FeatureItems = forwardRef(
  ({ label, canOnlySelectOne = false, features, currentState, hasMarginTop = false }: FeatureItemsProps, ref) => {
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
    // console.log('⭐️ FeatureItems:', label);

    useEffect(() => {
      if (canOnlySelectOne) {
        // * if 'null', return since we don't want an array like [null]
        if (!currentState) return;
        // * else, wrap string in array
        setSelectedFeatures([currentState]);
      } else {
        setSelectedFeatures(currentState);
      }
    }, []);

    // todo: look more into this
    useImperativeHandle(ref, () => {
      return {
        value: canOnlySelectOne ? (selectedFeatures.length ? selectedFeatures[0] : null) : selectedFeatures,
        getValue: () => (canOnlySelectOne ? selectedFeatures[0] : selectedFeatures),
      };
    });

    const onPressItem = (featureName: string) => {
      // * deselecting a feature
      if (selectedFeatures.includes(featureName)) {
        const updatedFeatures = selectedFeatures.filter((feature) => feature !== featureName);
        setSelectedFeatures(updatedFeatures);
      }
      // * selecting a feature
      else {
        if (canOnlySelectOne) {
          setSelectedFeatures([featureName]);
        } else {
          setSelectedFeatures((prevFeatures) => [...prevFeatures, featureName]);
        }
      }
    };

    return (
      <>
        <Label title={label} marginTop={hasMarginTop ? 40 : 0} />
        <View style={styles.feature_items_wrapper}>
          {features.map((feature) => {
            const { id, name } = feature;
            return (
              <Pressable key={id} onPress={() => onPressItem(name)} style={styles.feature_item_wrapper}>
                <FeatureItem
                  // key={id} // ! delete
                  title={name}
                  isSelected={selectedFeatures?.includes(name)}
                  // onPress={() => onPressItem(name)} // ! delete
                />
              </Pressable>
            );
          })}
        </View>
      </>
    );
  },
);

const styles = StyleSheet.create({
  feature_items_wrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // borderColor: 'orange',
    // borderWidth: 5,
  },
  feature_item_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    paddingVertical: 9, // or 12
    paddingHorizontal: 16,
    borderColor: colors.GRAY_LINE_1,
    borderWidth: 1,
    // borderColor: 'red',
    // borderWidth: 5,
  },
});

// export default memo(FeatureItems); // works but commenting out
export default FeatureItems;
