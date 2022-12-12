import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CameraOrLibraryModal, FullscreenModal, Text, TwoButtons } from '@components';
import CoordinatesInfo from './CoordinatesInfo';
import PlaceMainInfo from './PlaceMainInfo';
import LocationsInfo from './LocationsInfo';
import PublicRestroomInfo from './PublicRestroomInfo';
import PlaceAdditionalInfo from './PlaceAdditionalInfo';
import { colors, DEVICE_WIDTH } from '@constants';

/*
  todo: use Formik and Yup to handle form 
  todo (stretch): find a way to animate transition from one screen (unmount) to another (mount)
  todo (android): TwoButtons shows when keyboard is up -> fix this
  todo: add logic seeing if any info changed before pressing 'back' or 'next'
  todo: when user presses on 'X' on top right, if there are provided info so far, show modal asking 'are you sure? you'll lose all your progress'
  todo: modify place categories -> OverlayModal

  * FOR DECEMBER 7 ~ 8
  todo: handle situations where users change place type (public_restroom, single_floor_place, multi_floor_place) and then press NEXT at PlaceMainInfo (with previously added info) -> preserve added info actually
  todo: show different second screen for public restrooms
  todo: change floor name adding part to buttons
  todo: add 'place photos', 'location photo', 'restroom photos' using camera library
*/

const FORM_HEADER_TITLES = ['Drop Marker', 'Place Info', 'Locations Info', 'Additional Info'];

interface FormModalProps {
  isVisible: boolean;
  onClose: () => void; // ! naming?
}

const FormModal = ({ isVisible, onClose }: FormModalProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(1);
  const [hasMultipleFloors, setHasMultipleFloors] = useState(true);
  const [placeInfo, setPlaceInfo] = useState({
    name: 'Macys Herald Square',
    generalCategory: 'shopping',
    specificCategory: 'department_store',
    coordinates: {
      latitude: 0.0,
      longitude: 0.0,
    },
    images: [],
    costStatus: null, // 'free' | 'paid' | null; // todo: delete
    items: [],
  });
  const [floors, setFloors] = useState<any>([
    // {
    //   floorCode: 'floor_1',
    //   floorMapImageUrl: '',
    //   locations: [
    //     {
    //       id: Math.random().toString(),
    //       locationDescription: 'AAA',
    //       imageUrl: '',
    //       // imageUrl: 'https://via.placeholder.com/130/ff0000/?text=1',
    //       floorMapCoordinates: {},
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           // images: [],
    //           general: {},
    //           urinal: { standardCount: 1, hasTroughUrinal: true },
    //           toilet: { standardCount: 1, accessibleCount: 1 },
    //           sink: { faucetCount: 1 },
    //         },
    //         {
    //           gender: 'male',
    //           type: 'private',
    //           roomCount: 3,
    //           general: {},
    //           urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
    //           toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
    //           sink: { hasFaucet: true },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           general: {},
    //           urinal: { standardCount: 2, hasTroughUrinal: true },
    //           toilet: { standardCount: 2, accessibleCount: 2 },
    //           sink: { faucetCount: 2 },
    //         },
    //       ],
    //     },
    //     {
    //       id: Math.random().toString(),
    //       locationDescription: 'BBB',
    //       imageUrl: 'https://via.placeholder.com/130/ff0000/?text=2',
    //       floorMapCoordinates: {},
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           general: {},
    //           urinal: { standardCount: 3, hasTroughUrinal: false },
    //           toilet: { standardCount: 3, accessibleCount: 3 },
    //           sink: { faucetCount: 3 },
    //         },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   floorCode: 'floor_2',
    //   floorMapImageUrl: '',
    //   locations: [
    //     {
    //       id: Math.random().toString(),
    //       locationDescription: 'AAA',
    //       imageUrl: 'https://via.placeholder.com/130/ff0000/?text=3',
    //       floorMapCoordinates: {},
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           general: {},
    //           urinal: { standardCount: 4, hasTroughUrinal: false },
    //           toilet: { standardCount: 4, accessibleCount: 4 },
    //           sink: { faucetCount: 4 },
    //         },
    //         {
    //           gender: 'unisex',
    //           type: 'shared',
    //           general: {},
    //           urinal: { standardCount: 5, hasTroughUrinal: false },
    //           toilet: { standardCount: 5, accessibleCount: 5 },
    //           sink: { faucetCount: 5 },
    //         },
    //       ],
    //     },
    //     {
    //       id: Math.random().toString(),
    //       locationDescription: 'BBB',
    //       imageUrl: 'https://via.placeholder.com/130/ff0000/?text=4',
    //       floorMapCoordinates: {},
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           general: {},
    //           urinal: { standardCount: 6, hasTroughUrinal: false },
    //           toilet: { standardCount: 6, accessibleCount: 6 },
    //           sink: { faucetCount: 6 },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           general: {},
    //           urinal: { standardCount: 7, hasTroughUrinal: false },
    //           toilet: { standardCount: 7, accessibleCount: 7 },
    //           sink: { faucetCount: 7 },
    //         },
    //       ],
    //     },
    //   ],
    // },
  ]);
  const [showPlaceNameErrorMessage, setShowPlaceNameErrorMessage] = useState(false);
  const [showPlaceCategoryErrorMessage, setShowPlaceCategoryErrorMessage] = useState(false);
  // const [showCameraOrLibraryModal, setShowCameraOrLibraryModal] = useState(false);

  // const toggleCameraOrLibraryModalVisibility = () => {
  //   setShowCameraOrLibraryModal((prevState) => !prevState);
  // };

  const isPublicRestroom = placeInfo.specificCategory === 'public_restroom';
  const placeType = isPublicRestroom
    ? 'public_restroom'
    : hasMultipleFloors
    ? 'multi_floor_place'
    : 'single_floor_place';

  // console.log('⭐️FormModal placeInfo:', JSON.stringify(placeInfo, null, 2));
  // console.log('⭐️FormModal floors:', floors.length, JSON.stringify(floors, null, 2));

  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return false; // ! temp
      case 1:
        return !(placeInfo.name && placeInfo.generalCategory);
      case 2:
        switch (placeType) {
          case 'single_floor_place':
          case 'multi_floor_place':
            return !floors.length;
          case 'public_restroom':
            const isFloorsStateInPublicRestroomFormat =
              floors.length === 1 && floors[0].floorCode === 'single_floor_PUB_RES';
            const hasAddedRestroomInfo = floors[0].locations[0].restrooms.length > 0;
            return !(isFloorsStateInPublicRestroomFormat && hasAddedRestroomInfo);
          default: // do nothing
            break;
        }
        break;
      case 3:
        return;
      default: // do nothing
        break;
    }
  };

  const updatePlaceInfo = (name: string, value: any) => {
    setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, [name]: value }));
  };

  // todo: handle situations where users change place type (public_restroom, single_floor_place, multi_floor_place) and then press NEXT at PlaceMainInfo (with previously added info)
  const updateFormInfo = () => {
    switch (currentStepIndex) {
      case 0: // * PlaceMainInfo
        if (isPublicRestroom && !floors.length) {
          setFloors([
            {
              floorCode: 'single_floor_PUB_RES', // ! temp name
              floorMapImageUrl: '',
              locations: [
                {
                  id: Math.random().toString(),
                  locationDescription: 'single_location_PUB_RES', // ! temp name
                  imageUrl: '',
                  floorMapCoordinates: {},
                  restrooms: [],
                },
              ],
            },
          ]);
        } else {
          if (hasMultipleFloors) {
            //
          } else {
            setFloors([
              {
                floorCode: 'single_floor_PLACE', // ! temp name
                floorMapImageUrl: '',
                locations: [],
              },
            ]);
          }
        }
        break;
      case 1: // * LocationsInfo
        console.log('1');
        break;
      default: // do nothing
        break;
    }
  };

  const onPressLeftButton = () => {
    console.log('onPressLeftButton GO BACK');
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const onPressRightButton = () => {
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
      const formData = { ...placeInfo, floors };
      console.log('🎉🎉🎉SUBMIT🎉🎉🎉', JSON.stringify(formData, null, 2));
    }
  };

  const getHeaderTitles = () => {
    switch (currentStepIndex) {
      case 0:
        return 'Drop Marker';
      case 1:
        return 'Place Info';
      case 2:
        return isPublicRestroom ? 'Restroom Info' : 'Locations Info';
      case 3:
        return 'Additional Info';
      default: // do nothing
        return 'THIS SHOULDNT SHOW EITHER';
    }
  };

  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return <CoordinatesInfo />;
      case 1:
        return (
          <PlaceMainInfo // change component name to PlaceMainInfo?
            placeInfo={placeInfo}
            updatePlaceInfo={updatePlaceInfo} // ! delete
            setPlaceInfo={setPlaceInfo}
            hasMultipleFloors={hasMultipleFloors}
            setHasMultipleFloors={setHasMultipleFloors}
            showNameErrorMessage={showPlaceNameErrorMessage}
            setShowNameErrorMessage={setShowPlaceNameErrorMessage}
            showCategoryErrorMessage={showPlaceCategoryErrorMessage}
            setShowCategoryErrorMessage={setShowPlaceCategoryErrorMessage}
            // toggleCameraOrLibraryModalVisibility={toggleCameraOrLibraryModalVisibility}
          />
        );
      case 2:
        if (isPublicRestroom) {
          return <PublicRestroomInfo floors={floors} setFloors={setFloors} showRestroomsErrorMessage={true} />;
          // return <LocationsInfo floors={floors} setFloors={setFloors} />; // ! create new component
        } else {
          return <LocationsInfo floors={floors} setFloors={setFloors} />;
        }
      case 3:
        return <PlaceAdditionalInfo currentCostStatus={placeInfo.costStatus} setPlaceInfo={setPlaceInfo} />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return (
    <FullscreenModal
      headerTitleText={getHeaderTitles()}
      // headerTitleText={FORM_HEADER_TITLES[currentStepIndex]}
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
      {/* <CameraOrLibraryModal isVisible={showCameraOrLibraryModal} onClose={toggleCameraOrLibraryModalVisibility} /> */}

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
  progress_bar_wrapper: {},
  progress_bar: {
    height: 4,
    backgroundColor: colors.BLUE,
  },
  horizontal_scroll_view_wrapper: {},
});

export default FormModal;
