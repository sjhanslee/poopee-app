import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { FullscreenModal, Text, TwoButtons } from '@components';
import PlaceInfo from './PlaceInfo';
import RestroomLocationInfo from './RestroomLocationInfo';

/*
  todo:
  - currently placeFacilities, placeAmenities, and placeAccessibilityFeatures are arrays
    of numbers (id's) -> probs should change to strings in snakecase like 'drinking_fountain'
*/

interface FormModalProps {
  isVisible: boolean;
  hideModal: any;
}

const FormModal = ({ isVisible, hideModal }: FormModalProps) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    placeName: '',
    placeCategoryId: 0,
    hasMultipleFloors: false,
    floorsDescription: '',
    costStatus: null,
    placeFacilities: [],
    placeAmenities: [],
    placeAccessibilityFeatures: [],
  });
  // console.log('⭐️FormModal:');

  const FORM_HEADER_TITLES = ['Add Place Info', 'Add Restroom Location Info'];

  const renderCurrentStepScreen = () => {
    switch (step) {
      case 0:
        return <PlaceInfo formData={formData} setFormData={setFormData} />;
      case 1:
        return <RestroomLocationInfo formData={formData} setFormData={setFormData} />;
      default: // do nothing
        break;
    }
  };

  return (
    <FullscreenModal
      topBarTitle={FORM_HEADER_TITLES[step]}
      isVisible={isVisible}
      hasMarginTop={false}
      hideModal={hideModal}
    >
      {/* <Text>FullscreenModal</Text> */}
      <ScrollView horizontal scrollEnabled={false} style={styles.horizontal_scroll_view_wrapper}>
        {/* <Text>FormModal horizontal scroll view </Text> */}
        {renderCurrentStepScreen()}
      </ScrollView>
      <TwoButtons
        titleLeftButton={'Back'}
        titleRightButton={'Next'}
        // onPressLeftButton={}
        // onPressRightButton={() => navigation.navigate(routes.ADD_RESTROOM_LOCATION_INFO, { hasMultipleFloors })}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  horizontal_scroll_view_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
});

export default FormModal;
