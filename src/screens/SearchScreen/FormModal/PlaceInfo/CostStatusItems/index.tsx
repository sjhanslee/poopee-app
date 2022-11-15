import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { StyleSheet } from 'react-native';
import { NewFeatureItems } from '@components';

const TEMP_PLACE_COST_STATUSES = [
  { id: 1, name: 'free_free_free_free_free_free_free_free_free_free_freefreefreefree', imageUrl: '' },
  { id: 2, name: 'paid', imageUrl: '' },
];

export type CostStatusItemsHandle = {
  value: 'free' | 'paid' | null;
  getValue: () => 'free' | 'paid' | null;
};

interface CostStatusItemsProps {
  currentStatus: 'free' | 'paid' | null;
}

const CostStatusItems = forwardRef(({ currentStatus }: CostStatusItemsProps, ref) => {
  const [selectedStatus, setSelectedStatus] = useState<'free' | 'paid' | null>(currentStatus); // ! not sure if good practice to assign currentStatus here
  // console.log('😎CostStatusItems:', selectedStatus);

  // useEffect(() => {
  //   setSelectedStatus(currentStatus);
  // }, []);

  // todo: look more into this
  useImperativeHandle(ref, () => {
    return {
      value: selectedStatus,
      getValue: () => selectedStatus,
    };
  });

  const onPressItem = (statusName: 'free' | 'paid') => {
    // * deselecting a status
    if (selectedStatus === statusName) {
      setSelectedStatus(null);
    }
    // * selecting a status
    else {
      setSelectedStatus(statusName);
    }
  };

  return (
    <NewFeatureItems
      labelText={'Cost to use restroom'}
      allFeatures={TEMP_PLACE_COST_STATUSES}
      currentStatus={selectedStatus} // !
      canOnlySelectOne
      onPressItem={onPressItem}
    />
  );
});

const styles = StyleSheet.create({
  wrapper: {},
});

export default CostStatusItems;
