import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { FullscreenModal, Text, TwoButtons } from '@components';
import PlaceInfo from './PlaceInfo';
import RestroomLocationInfo from './RestroomLocationInfo';
import { colors, DEVICE_WIDTH } from '@constants';
import { TextFieldHandle } from 'src/components/TextField';

/*
  todo: currently placeFacilities, placeAmenities, and placeAccessibilityFeatures are arrays of numbers (id's) -> probs should change to strings in snakecase like 'drinking_fountain'
  todo: ask Josh how to store 'problems' -> in array or object form? (need updatedDate)
  todo: remove 'hasMultipleFloors', 'floorsDescription', 'costStatus', etc. from state (stuff we don't need to keep track of until submission)
*/

const TOTAL_NUMBER_OF_STEPS = 3;
const FORM_HEADER_TITLES = ['Place Info', 'Restroom Location Info'];

interface FormModalProps {
  isVisible: boolean;
  hideModal: any;
}

const FormModal = ({ isVisible, hideModal }: FormModalProps) => {
  // console.log('⭐️FormModal:');
  const [currentStep, setCurrentStep] = useState(0);
  const [placeInfo, setPlaceInfo] = useState({
    // name: '', // * replaced with placeNameRef.current?.value
    categoryId: 0,
    hasMultipleFloors: false,
    // floorsDescription: '', // ! change to floorListDescription?  // * replaced with floorsDescriptionRef.current?.value
    costStatus: null, // * 'free' | 'paid' | null
    items: [],
    facilities: [],
    amenities: [],
    accessibilityFeatures: [],
  });
  const [restroomLocations, setRestroomLocations] = useState([
    {
      floorDescription: '', // ! change to floor?
      locationDescription: '', // * userDescription
      // direction: '',
      // nearby: '',
      restroomFacilities: [], // * for details, see RestroomLocationInfo.tsx -> onPressFacilityItem => selecting a facility
    },
  ]);
  const placeNameRef = useRef<TextFieldHandle>(null);
  const placeCategoryIdRef = useRef(null);
  const floorsDescriptionRef = useRef<TextFieldHandle>(null);
  const restroomLocationFloorRef = useRef<TextFieldHandle>(null); // todo: find better variable name
  const restroomLocationDescriptionRef = useRef<TextFieldHandle>(null);

  console.log('1️⃣placeNameRef:', placeNameRef.current?.getValue());
  console.log('2️⃣floorsDescriptionRef:', floorsDescriptionRef.current?.getValue());

  console.log('3️⃣ placeInfo:', JSON.stringify(placeInfo, null, 2));
  // console.log('😍😍😍 restroomLocations:', JSON.stringify(restroomLocations, null, 2));

  const renderCurrentStepScreen = () => {
    switch (currentStep) {
      case 0:
        return (
          <PlaceInfo
            placeInfo={placeInfo}
            setPlaceInfo={setPlaceInfo}
            placeNameRef={placeNameRef}
            placeCategoryIdRef={placeCategoryIdRef}
            floorsDescriptionRef={floorsDescriptionRef}
          />
        );
      case 1:
        return (
          <RestroomLocationInfo
            restroomLocations={restroomLocations}
            setRestroomLocations={setRestroomLocations}
            restroomLocationFloorRef={restroomLocationFloorRef}
            restroomLocationDescriptionRef={restroomLocationDescriptionRef}
          />
        );
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  const onPressLeftButton = () => {
    if (currentStep > 0) {
      console.log('onPressLeftButton GO BACK');
      setCurrentStep((prevStep) => prevStep - 1);
    } else {
      console.log('onPressLeftButton CANT GO BACK');
    }
  };

  const onPressRightButton = () => {
    console.log('✅ onNext placeNameRef:', placeNameRef.current?.value);
    console.log('✅ onNext floorsDescriptionRef:', floorsDescriptionRef.current?.value);
    console.log('✅ onNext restroomLocationFloorRef:', restroomLocationFloorRef.current?.value);
    console.log('✅ onNext restroomLocationDescriptionRef:', restroomLocationDescriptionRef.current?.value);
    if (currentStep < 2) {
      console.log('onPressRightButton NEXT SCREEN');
      setCurrentStep((prevStep) => prevStep + 1);
    } else {
      console.log('onPressRightButton SUBMIT');
    }
  };

  return (
    <FullscreenModal
      topBarTitle={FORM_HEADER_TITLES[currentStep]}
      isVisible={isVisible}
      hasMarginTop={false}
      hideModal={hideModal}
    >
      <View style={styles.progress_bar_wrapper}>
        <View style={[styles.progress_bar, { width: ((currentStep + 1) / TOTAL_NUMBER_OF_STEPS) * DEVICE_WIDTH }]} />
      </View>
      {/* <Text>FullscreenModal</Text> */}
      <ScrollView horizontal scrollEnabled={false} style={styles.horizontal_scroll_view_wrapper}>
        {/* <Text>FormModal horizontal scroll view </Text> */}
        {renderCurrentStepScreen()}
      </ScrollView>
      <TwoButtons
        titleLeftButton={'Back'}
        titleRightButton={'Next'}
        onPressLeftButton={onPressLeftButton}
        onPressRightButton={onPressRightButton}
      />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  progress_bar_wrapper: {
    // borderColor: 'red',
    // borderWidth: 1,
  },
  progress_bar: {
    height: 4,
    backgroundColor: colors.SECONDARY,
  },
  horizontal_scroll_view_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
});

export default FormModal;
