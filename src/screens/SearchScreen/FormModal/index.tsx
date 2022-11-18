import React, { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { FullscreenModal, Text, TwoButtons } from '@components';
import PlaceInfo from './PlaceInfo';
import RestroomLocationInfo from './RestroomLocationInfo';
import PhotosAndVideos from './PhotosAndVideos.tsx';
import { OptionalTextFieldHandle } from 'src/components/OptionalTextField'; // todo: fix route
import { MultipleFloorsQuestionHandle } from './PlaceInfo/MultipleFloorsQuestion';
import { AdditionalChecklistModalHandle } from './PlaceInfo/AdditionalChecklistModal';
import { CostStatusItemsHandle } from './PlaceInfo/CostStatusItems';
import { colors, DEVICE_WIDTH } from '@constants';

/*
  todo: ask Josh how to store 'reports' -> in array or object form? (need updatedDate) -> ANSWER: array is better
  todo (stretch): find a way to animate transition from one screen (unmount) to another (mount)
  todo: find out difference type and interface in TypeScript
  todo (android): TwoButtons shows when keyboard is up -> fix this
  todo: add logic seeing if any info changed before pressing 'back' or 'next'

  todo: when user presses on 'X' on top right, if there are provided info so far, show modal asking 'are you sure? you'll lose all your progress'
  todo: modify place categories, floors, price list, restroom features
  todo: add 'add place photo', 'add floor maps' at top and use camera library

  * FOR THURSDAY 11/17 *
    * PlaceInfo
  todo: get rid of AdditionalChecklistModal -> move those FeatureItems to bottom of PlaceInfo
  todo: if user selects 'paid' as costStatus
  todo:   OPTION A: should popup modal asking if they would like to add items (hard method -> need to create modal component)
  todo:             - if they select 'yes', show price list fullscreen modal, else do nothing (users should be able to change their minds later and decide to add items tho...)
  todo:   OPTION B: should show 'add item' square box button (CodeWithMosh style -> then won't need to make PriceListScreen) right below CostStatusItems (easy method)
  todo:             - would solve problem where users can only see 'add items' modal once in OPTION A
  todo:             - after users add items, show them via a horizontal ScrollView right below
  todo: 🤔 should we add floors via horizontal ScrollView like items? Or should we create a FloorInfo component?

    * RestroomLocationInfo
  todo: get rid placeHasMultipleFloors-related code in RestroomLocationInfo
  todo: RestroomLocationInfo should be like PriceListScreen on Figma?
*/

const FORM_HEADER_TITLES = ['Place Info', 'Restroom Location Info', 'Photos & Videos'];

interface FormModalProps {
  isVisible: boolean;
  onClose: any; // ! naming?
}

const FormModal = ({ isVisible, onClose }: FormModalProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [placeInfo, setPlaceInfo] = useState({
    coordinatesInfo: {
      latitude: 0.0,
      longitude: 0.0,
    },
    name: '',
    generalCategory: '',
    specificCategory: '',
    categoryId: 0,
    hasMultipleFloors: false, // * replaced with placeHasMultipleFloorsRef
    floorsDescription: '', // ! change to floorListDescription?  // * replaced with placeFloorsDescriptionRef
    costStatus: null, // * 'free' | 'paid' | null, replaced with placeCostStatusRef
    items: [],
    // facilities: [], // ! delete
    // amenities: [], // ! delete
    // accessibilityFeatures: [], // ! delete
    featuresInfo: {
      facilities: [],
      amenities: [],
      accessibilityFeatures: [],

      hasStandardParking: false,
      hasAccessibleParking: false,
      parkingLocations: [
        { name: '', imageUrl: '', coordinatesInfo: { latitude: 0.0, longitude: 0.0 }, hasAccessibleParking: false },
      ],

      hasAccessibleEntrance: false,
      entrances: [{ name: '', imageUrl: '', coordinatesInfo: { latitude: 0.0, longitude: 0.0 }, isAccessible: false }],

      hasElevator: false,
      hasDrinkingFountain: false,
      hasEmergencyCallBox: false,
      hasCommunalSink: false,
      hasBench: false,
      hasBrailleSignage: false,
      hasAccessibleShowers: false, // ! delete?
    },
  });
  const [restroomLocations, setRestroomLocations] = useState([
    {
      id: Math.random().toString(), // todo: replace with uuid later
      floorDescription: '', // ! change to floor?
      locationDescription: '', // * userDescription
      nearbyPlace: '',
      restroomFacilities: [], // * for details, see RestroomLocationInfo.tsx -> onPressFacilityItem => selecting a facility
    },
    // {
    //   id: 2,
    //   floorDescription: '2F', // ! change to floor?
    //   locationDescription: 'near Wertheim Study', // * userDescription
    //   nearbyPlace: 'Wertheim Study',
    //   restroomFacilities: [], // * for details, see FacilityItems -> onPressItem => selecting a facility
    // },
  ]);
  const [showPlaceNameErrorMessage, setShowPlaceNameErrorMessage] = useState(false);
  const [showPlaceCategoryErrorMessage, setShowPlaceCategoryErrorMessage] = useState(false);
  const [showRestroomLocationFloorDescriptionErrorMessage, setShowRestroomLocationFloorDescriptionErrorMessage] =
    useState(false);

  const placeHasMultipleFloorsRef = useRef<MultipleFloorsQuestionHandle>(null);
  const placeFloorsDescriptionRef = useRef<OptionalTextFieldHandle>(null);
  const placeCostStatusRef = useRef<CostStatusItemsHandle>(null);
  const placeFeaturesInfoRef = useRef<AdditionalChecklistModalHandle>(null);
  const restroomLocationDescriptionRef = useRef<OptionalTextFieldHandle>(null);
  // const firstRestroomLocationFacilitiesRef = useRef(null);
  // const currentStepIndexRef = useRef(0)

  console.log('⭐️FormModal placeInfo:', JSON.stringify(placeInfo, null, 2));
  // console.log(
  //   '⭐️FormModal currentStepIndex:',
  //   currentStepIndex,
  //   'restroomLocations:',
  //   JSON.stringify(restroomLocations, null, 2),
  // );

  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return !(placeInfo.name && placeInfo.generalCategory);
      case 1:
        return restroomLocations.some((location) => location.floorDescription.length === 0);
      case 2:
        return;
      default: // do nothing
        break;
    }
  };

  const updatePlaceInfo = (name: string, value: any) => {
    setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, [name]: value }));
  };

  const updateRestroomLocationInfo = (locationIndex: number, name: string, value: any) => {
    setRestroomLocations((prevRestroomLocations) => {
      const updatedRestroomLocations = prevRestroomLocations.map((location, index) => {
        if (locationIndex === index) {
          return { ...location, [name]: value };
        }
        return location;
      });
      return updatedRestroomLocations;
    });
  };

  const updateFormInfo = () => {
    switch (currentStepIndex) {
      case 0: // * PlaceInfo
        const isPlaceMultipleFloorsStateChanged =
          placeInfo.hasMultipleFloors !== placeHasMultipleFloorsRef.current?.value; // ! naming
        const isPlaceFloorsDescriptionChanged =
          placeFloorsDescriptionRef.current?.value !== undefined &&
          placeInfo.floorsDescription !== placeFloorsDescriptionRef.current?.value; // ! naming
        const isPlaceCostStatusChanged = placeInfo.costStatus !== placeCostStatusRef.current?.value; // ! naming

        const hasUpdatedInfo =
          isPlaceMultipleFloorsStateChanged || isPlaceFloorsDescriptionChanged || isPlaceCostStatusChanged;
        console.log('🔥🔥hasUpdatedInfo:', hasUpdatedInfo);

        if (hasUpdatedInfo) {
          // ! not sure if better to add switch statement
          updatePlaceInfo('hasMultipleFloors', placeHasMultipleFloorsRef.current?.value);
          const updatedFloorsDescription = placeFloorsDescriptionRef.current?.value
            ? placeFloorsDescriptionRef.current?.value
            : '';
          updatePlaceInfo('floorsDescription', updatedFloorsDescription);
          updatePlaceInfo('costStatus', placeCostStatusRef.current?.value);
        }
        break;
      case 1: // * RestroomLocationInfo
        console.log('1');
        break;
      default: // do nothing
        break;
    }
  };

  const onPressLeftButton = () => {
    console.log('👈 onBack placeHasMultipleFloorsRef:', placeHasMultipleFloorsRef.current?.value);
    console.log('👈 onBack placeFloorsDescriptionRef:', placeFloorsDescriptionRef.current?.value);
    console.log('👈 onBack placeCostStatusRef:', placeCostStatusRef.current?.value);
    console.log('onPressLeftButton GO BACK');
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const onPressRightButton = () => {
    console.log('👉 onNext placeHasMultipleFloorsRef:', placeHasMultipleFloorsRef.current?.value);
    console.log('👉 onNext placeFloorsDescriptionRef:', placeFloorsDescriptionRef.current?.value);
    console.log('👉 onNext placeCostStatusRef:', placeCostStatusRef.current?.value);
    console.log('👉 onNext restroomLocationDescriptionRef:', restroomLocationDescriptionRef.current?.value);

    if (isButtonDisabled()) {
      switch (currentStepIndex) {
        case 0:
          if (!placeInfo.name) {
            setShowPlaceNameErrorMessage(true);
          }
          if (!placeInfo.generalCategory) {
            setShowPlaceCategoryErrorMessage(true);
          }
          return;
        case 1:
          return;
        default: // do nothing
          return;
      }
    }

    updateFormInfo();

    // * proceed to next step
    if (currentStepIndex < FORM_HEADER_TITLES.length - 1) {
      console.log('👉👉👉 onPressRightButton NEXT SCREEN 👉👉👉');
      setCurrentStepIndex((prevStep) => prevStep + 1);
    }
    // * submit form
    else {
      // const formData = {};
      // console.log('🎉🎉🎉SUBMIT🎉🎉🎉', JSON.stringify(formData, null, 2));
    }
  };

  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return (
          <PlaceInfo
            placeInfo={placeInfo}
            updatePlaceInfo={updatePlaceInfo} // ! delete
            // setPlaceInfo={setPlaceInfo}
            showNameErrorMessage={showPlaceNameErrorMessage}
            setShowNameErrorMessage={setShowPlaceNameErrorMessage}
            showCategoryErrorMessage={showPlaceCategoryErrorMessage}
            setShowCategoryErrorMessage={setShowPlaceCategoryErrorMessage}
            hasMultipleFloorsRef={placeHasMultipleFloorsRef}
            floorsDescriptionRef={placeFloorsDescriptionRef}
            costStatusRef={placeCostStatusRef}
            featuresInfoRef={placeFeaturesInfoRef}
          />
        );
      case 1:
        return (
          <RestroomLocationInfo
            restroomLocations={restroomLocations}
            setRestroomLocations={setRestroomLocations}
            updateRestroomLocationInfo={updateRestroomLocationInfo}
            showFloorDescriptionErrorMessage={showRestroomLocationFloorDescriptionErrorMessage}
            setShowFloorDescriptionErrorMessage={setShowRestroomLocationFloorDescriptionErrorMessage}
            placeHasMultipleFloors={placeInfo.hasMultipleFloors}
            // placeHasMultipleFloors={true} // ! TEMP -> delete after working on RestroomLocationInfo
            restroomLocationDescriptionRef={restroomLocationDescriptionRef} // ! get rid of ref?
          />
        );
      case 2:
        return <PhotosAndVideos />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return (
    <FullscreenModal
      headerTitleText={FORM_HEADER_TITLES[currentStepIndex]}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onClose}
    >
      <View style={styles.progress_bar_wrapper}>
        <View
          style={[styles.progress_bar, { width: ((currentStepIndex + 1) / FORM_HEADER_TITLES.length) * DEVICE_WIDTH }]}
        />
      </View>

      {renderCurrentStepScreen()}

      <TwoButtons
        leftButtonText={'Back'}
        rightButtonText={currentStepIndex === FORM_HEADER_TITLES.length - 1 ? 'Submit' : 'Next'}
        isLeftButtonHidden={currentStepIndex === 0}
        isRightButtonDisabled={isButtonDisabled()}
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
    backgroundColor: colors.BLUE,
  },
  horizontal_scroll_view_wrapper: {
    // borderColor: 'orange',
    // borderWidth: 5,
  },
});

export default FormModal;
