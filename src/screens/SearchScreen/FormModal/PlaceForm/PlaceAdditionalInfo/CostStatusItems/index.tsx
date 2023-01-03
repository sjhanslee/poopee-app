import React from 'react';
import { StyleSheet } from 'react-native';
import { NewFeatureItems } from '@components';

const TEMP_PLACE_COST_STATUSES = [
  // { id: 1, name: 'free', imageUrl: '' },
  // { id: 2, name: 'paid', imageUrl: '' },
  { id: 1, name: 'open_to_public', imageUrl: '' },
  { id: 2, name: 'for_customers_only', imageUrl: '' },
];

interface CostStatusItemsProps {
  currentStatus: 'free' | 'paid' | null;
  setPlaceInfo: any;
}

const CostStatusItems = ({ currentStatus, setPlaceInfo }: CostStatusItemsProps) => {
  const onPressItem = (statusName: 'free' | 'paid') => {
    setPlaceInfo((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      // * deselecting a status
      if (updatedInfo.costStatus === statusName) {
        updatedInfo.costStatus = null;
      }
      // * selecting a status
      else {
        updatedInfo.costStatus = statusName;
      }
      return updatedInfo;
    });
  };

  return (
    <NewFeatureItems
      labelText={'Cost to use restroom'}
      allFeatures={TEMP_PLACE_COST_STATUSES}
      currentStatus={currentStatus}
      canOnlySelectOne
      onPressItem={onPressItem}
      style={styles.feature_items_wrapper}
    />
  );
};

const styles = StyleSheet.create({
  feature_items_wrapper: {
    marginBottom: 24,
    // borderColor: 'blue',
    // borderWidth: 1,
  },
});

export default CostStatusItems;
