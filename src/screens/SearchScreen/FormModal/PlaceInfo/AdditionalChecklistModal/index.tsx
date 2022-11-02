import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { FeatureItems, FullscreenModal, Heading, NewFeatureItems } from '@components';

// todo: delete ref (seems like it's not being used anywhere)

const TEMP_PLACE_FACILITIES = [
  { id: 1, name: 'elevator', imageUrl: '' },
  { id: 2, name: 'parking', imageUrl: '' },
];

const TEMP_PLACE_AMENITIES = [
  { id: 1, name: 'drinking_fountain', imageUrl: '' },
  { id: 2, name: 'emergency_call_box', imageUrl: '' },
  { id: 3, name: 'communal_sink', imageUrl: '' },
  { id: 4, name: 'bench', imageUrl: '' },
];

const TEMP_PLACE_ACCESSIBILITY_FEATURES = [
  { id: 1, name: 'accessible_entrance', imageUrl: '' },
  { id: 2, name: 'accessible_parking', imageUrl: '' },
  { id: 3, name: 'accessible_showers', imageUrl: '' },
  { id: 4, name: 'braille_signage', imageUrl: '' },
];

export type AdditionalChecklistModalHandle = {
  value: any;
  getValue: () => any;
};

interface AdditionalChecklistModalProps {
  currentFeaturesInfo: any;
  isVisible: boolean;
  toggleVisibility: () => void;
  updatePlaceInfo: (name: string, value: any) => void;
}

const AdditionalChecklistModal = forwardRef(
  ({ currentFeaturesInfo, isVisible, toggleVisibility, updatePlaceInfo }: AdditionalChecklistModalProps, ref) => {
    const [selectedFeaturesInfo, setSelectedFeaturesInfo] = useState(currentFeaturesInfo); // ! not sure if better to assign currentFeaturesInfo here right away
    // const [selectedFeaturesInfo, setSelectedFeaturesInfo] = useState({
    //   facilities: [],
    //   amenities: [],
    //   accessibilityFeatures: [],
    // });
    console.log('🏳️‍🌈 selectedFeaturesInfo:', JSON.stringify(selectedFeaturesInfo, null, 2));

    // useEffect(() => {
    //   setSelectedFeaturesInfo(currentFeaturesInfo);
    // }, []);

    // todo: look more into this
    useImperativeHandle(ref, () => {
      return {
        value: selectedFeaturesInfo,
        getValue: () => selectedFeaturesInfo,
      };
    });

    const onPressItem = (categoryName: string, featureName: string) => {
      // * deselecting a feature
      if (selectedFeaturesInfo[categoryName].includes(featureName)) {
        const updatedFeatures = selectedFeaturesInfo[categoryName].filter((feature) => feature !== featureName);
        setSelectedFeaturesInfo((prevInfo) => ({ ...prevInfo, [categoryName]: updatedFeatures }));
      }
      // * selecting a feature
      else {
        setSelectedFeaturesInfo((prevInfo) => ({
          ...prevInfo,
          [categoryName]: [...prevInfo[categoryName], featureName],
        }));
      }
    };

    const onPressCancel = () => {
      toggleVisibility();
    };

    const onPressDone = () => {
      const { facilities, amenities, accessibilityFeatures } = currentFeaturesInfo;
      const isSameFacilities =
        facilities.length === selectedFeaturesInfo.facilities.length &&
        facilities.every((facility: string) => selectedFeaturesInfo.facilities.includes(facility));
      const isSameAmenities =
        amenities.length === selectedFeaturesInfo.amenities.length &&
        amenities.every((amenity: string) => selectedFeaturesInfo.amenities.includes(amenity));
      const isSameAccessibilityFeatures =
        accessibilityFeatures.length === selectedFeaturesInfo.accessibilityFeatures.length &&
        accessibilityFeatures.every((feature: string) => selectedFeaturesInfo.accessibilityFeatures.includes(feature));

      const hasUpdatedInfo = !(isSameFacilities && isSameAmenities && isSameAccessibilityFeatures);
      console.log('🔥 hasUpdatedInfo:', hasUpdatedInfo);

      if (hasUpdatedInfo) {
        updatePlaceInfo('featuresInfo', selectedFeaturesInfo);
      }

      toggleVisibility();
    };

    return (
      <FullscreenModal
        headerTitleText={'Additional Checklist'}
        isVisible={isVisible}
        headerLeftButtonText={'Cancel'}
        headerRightButtonText={'Done'}
        onPressLeftHeaderButton={onPressCancel}
        onPressRightHeaderButton={onPressDone}
        hasMarginTop
      >
        <ScrollView>
          <Heading text={'Select all that apply'} />
          <NewFeatureItems
            labelText={'Facilities'}
            allFeatures={TEMP_PLACE_FACILITIES}
            currentFeatures={selectedFeaturesInfo.facilities}
            category={'facilities'}
            onPressItem={onPressItem}
            style={styles.feature_items_wrapper}
          />
          <NewFeatureItems
            labelText={'Amenities'}
            allFeatures={TEMP_PLACE_AMENITIES}
            currentFeatures={selectedFeaturesInfo.amenities}
            category={'amenities'}
            onPressItem={onPressItem}
            style={styles.feature_items_wrapper}
          />
          <NewFeatureItems
            labelText={'Accessibility'}
            allFeatures={TEMP_PLACE_ACCESSIBILITY_FEATURES}
            currentFeatures={selectedFeaturesInfo.accessibilityFeatures}
            category={'accessibilityFeatures'}
            onPressItem={onPressItem}
          />
        </ScrollView>
      </FullscreenModal>
    );
  },
);

const styles = StyleSheet.create({
  wrapper: {},
  feature_items_wrapper: {
    marginBottom: 40,
  },
});

export default AdditionalChecklistModal;
