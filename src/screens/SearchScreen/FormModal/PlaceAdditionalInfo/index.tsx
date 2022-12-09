import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import CostStatusItems from './CostStatusItems';
import { BOTTOM_INSET } from '@constants';

type PlaceAdditionalInfoProps = {
  currentCostStatus: 'free' | 'paid' | null;
  setPlaceInfo: any;
};

const PlaceAdditionalInfo = ({ currentCostStatus, setPlaceInfo }: PlaceAdditionalInfoProps) => {
  return (
    <ScrollView
      contentContainerStyle={styles.vertical_scrollable_content_wrapper}
      style={styles.vertical_scrollable_wrapper}
    >
      <CostStatusItems currentStatus={currentCostStatus} setPlaceInfo={setPlaceInfo} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  vertical_scrollable_wrapper: {
    // borderColor: 'red',
    // borderWidth: 5,
  },
  vertical_scrollable_content_wrapper: {
    paddingTop: 24,
    paddingBottom: BOTTOM_INSET + 50 + 24, // 50 is rough estimate of button height
  },
});

export default PlaceAdditionalInfo;
