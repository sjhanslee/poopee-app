import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Text } from '@atoms';
import { TwoButtons } from '@molecules';
import { FullscreenModal } from '@organisms';
import PlaceForm from './PlaceForm';
import PublicRestroomForm from './PublicRestroomForm';
import { colors, DEVICE_WIDTH } from '@constants';

import { useMutation } from '@apollo/client';
import { CREATE_PLACE } from '@gql';

/*
  * DONE
  // todo: change floor name adding part to buttons + text input
  // todo: floor order prop (common floors only)
  // todo: add coordinates -> install google maps library
  // todo: SubmissionsScreen
  // todo: install item-dragging library for floors ordering
  // todo: apply Alerts in certain actions
  ㄴ when user presses on 'X' on top right, if there are provided info so far, show modal asking 'are you sure? you'll lose all your progress'
  // todo: show diff UI for restroom with added fixtures info/image/etc. in RestroomItem

  * MAIN
  todo: fix placeInfo.coordinates structure (remove latitudeDelta and longitudeDelta) -> it's very confusing right now

  * LATER
  todo: create Google Maps API key for android
  todo: update installed libraries to latest versions
  todo: need to add permissions stuff
  todo (android): TwoButtons shows when keyboard is up -> fix this
  todo: PlaceAdditionalInfo -> ItemInput -> price format (00.00 for USD, 0,000 for KRW, etc.)
  todo: fix import route for PublicRestroom Place-related files
  todo: should be able to save progress via AsyncStorage

  * AFTER FINISHING BETA VERSION
  todo (stretch): find a way to animate transition from one screen (unmount) to another (mount)
  todo: show loading animation during submission
  todo: use Formik and Yup to handle form
  todo: add option to add tags to images
  todo: modify place categories -> OverlayModal
  todo: LocationInfo -> add OverlayModal showing all floor names in our db when user decides to select an uncommon floor -> user can select a floor
  */

const PLACE_FORM_HEADER_TITLES = ['Drop Marker', 'Place Info', 'Locations Info', 'Additional Info'];
const PUBLIC_RESTROOM_FORM_HEADER_TITLES = ['Drop Marker', 'Restroom Info', 'Additional Info'];

type FormModalProps = {
  isPublicRestroom: boolean;
  isVisible: boolean;
  onClose: () => void;
};

const FormModal = ({ isPublicRestroom, isVisible, onClose }: FormModalProps) => {
  const [createPlace, { data, error }] = useMutation(CREATE_PLACE);

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [placeInfo, setPlaceInfo] = useState({
    name: '', // Macys Herald Square
    areaName: null,
    generalCategory: '', // shopping
    specificCategory: '', // department_store
    coordinates: {
      latitude: 0.0,
      longitude: 0.0,
      latitudeDelta: 0.5, // ! removing this when submitting form // ! FIX CODE (MESSY)
      longitudeDelta: 0.5, // ! removing this when submitting form // ! FIX CODE (MESSY)
    },
    images: [
      // { uri: '', type: '', name: '' }
    ],
    items: [
      // {
      //   name: 'initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go',
      //   price: 15.01,
      //   currencyCode: 'USD', // 'USD', 'KRW'
      //   images: [
      //     {
      //       uri: 'https://via.placeholder.com/130/ffd600/?text=1',
      //       type: 'temp type 1',
      //       name: 'temp name 1',
      //     },
      //   ], // only one image
      // },
    ],
  });
  const [floors, setFloors] = useState<any>([
    // {
    //   floorCode: 'floor_1',
    //   order: 0,
    //   locations: [
    //     {
    //       description: 'AAA',
    //       images: [{ uri: 'https://via.placeholder.com/130/008000/?text=1', type: 'temp type', name: 'temp name' }],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           images: [
    //             {
    //               uri: 'https://via.placeholder.com/130/ffd600/?text=restroompic',
    //               type: 'temp type',
    //               name: 'temp name',
    //             },
    //           ],
    //           urinal: { standardCount: 1, hasTroughUrinal: true },
    //           toilet: { standardCount: 1, accessibleCount: 1 },
    //         },
    //         {
    //           gender: 'male',
    //           type: 'private',
    //           roomCount: 3,
    //           images: [],
    //           urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
    //           toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           images: [],
    //           urinal: { standardCount: 2, hasTroughUrinal: true },
    //           toilet: { standardCount: 2, accessibleCount: 2 },
    //         },
    //       ],
    //     },
    //     {
    //       description: 'BBB',
    //       images: [{ uri: 'https://via.placeholder.com/130/008000/?text=2', type: 'temp type', name: 'temp name' }],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           images: [],
    //           urinal: { standardCount: 3, hasTroughUrinal: false },
    //           toilet: { standardCount: 3, accessibleCount: 3 },
    //         },
    //       ],
    //     },
    //   ],
    // },
    // {
    //   floorCode: 'floor_2',
    //   order: 1,
    //   locations: [
    //     {
    //       description: 'AAA',
    //       images: [{ uri: 'https://via.placeholder.com/130/ff0000/?text=3', type: 'temp type', name: 'temp name' }],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           images: [],
    //           urinal: { standardCount: 4, hasTroughUrinal: false },
    //           toilet: { standardCount: 4, accessibleCount: 4 },
    //         },
    //         {
    //           gender: 'unisex',
    //           type: 'shared',
    //           images: [],
    //           urinal: { standardCount: 5, hasTroughUrinal: false },
    //           toilet: { standardCount: 5, accessibleCount: 5 },
    //         },
    //       ],
    //     },
    //     {
    //       description: 'BBB',
    //       images: [{ uri: 'https://via.placeholder.com/130/ff0000/?text=4', type: 'temp type', name: 'temp name' }],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           images: [],
    //           urinal: { standardCount: 6, hasTroughUrinal: false },
    //           toilet: { standardCount: 6, accessibleCount: 6 },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           images: [],
    //           urinal: { standardCount: 7, hasTroughUrinal: false },
    //           toilet: { standardCount: 7, accessibleCount: 7 },
    //         },
    //       ],
    //     },
    //   ],
    // },
  ]);
  const [showNameErrorMessage, setShowNameErrorMessage] = useState(false);
  const [showCategoryErrorMessage, setShowCategoryErrorMessage] = useState(false);
  const [showPlacePhotoErrorMessage, setShowPlacePhotoErrorMessage] = useState(false);
  const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);

  const formHeaderTitles = isPublicRestroom ? PUBLIC_RESTROOM_FORM_HEADER_TITLES : PLACE_FORM_HEADER_TITLES;
  // console.log('⏰ FormModal formHeaderTitles:', formHeaderTitles);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === formHeaderTitles.length - 1;

  // console.log('⭐️ FormModal placeInfo:', JSON.stringify(placeInfo, null, 2));
  // console.log('⭐️ FormModal floors:', floors.length, JSON.stringify(floors, null, 2));

  // * if place is public restroom, update place category and floors state on mount
  useEffect(() => {
    if (isPublicRestroom) {
      setPlaceInfo((prevInfo) => ({ ...prevInfo, generalCategory: 'public', specificCategory: 'public_restroom' }));
      setFloors([
        {
          floorCode: 'single_floor',
          order: 1,
          locations: [{ description: 'single_location', images: [], restrooms: [] }],
          // locations: [{ id: '1', description: 'single_location', images: [], restrooms: [] }],
        },
      ]);
    }
  }, []);

  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return !(placeInfo.coordinates.latitude && placeInfo.coordinates.longitude); // ! temp
      case 1:
        return isPublicRestroom
          ? !(placeInfo.name && placeInfo.images.length && floors[0].locations[0].restrooms.length)
          : !(placeInfo.name && placeInfo.generalCategory);
      case 2:
        return isPublicRestroom ? false : !floors.length;
      case 3:
        return;
      default: // do nothing
        break;
    }
  };

  const goToPreviousStep = () => {
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const goToNextStep = () => {
    setCurrentStepIndex((prevStep) => prevStep + 1);
  };

  const submitForm = async (formInfo) => {
    console.log('🎉 submitForm called');
    try {
      // const result = {};
      const result = await createPlace({ variables: { place: formInfo } });
      console.log('🎉🎉 result', JSON.stringify(result, null, 2));
      // console.log('🎉🎉🎉 data', JSON.stringify(data, null, 2));
    } catch (err) {
      console.log('❌❌❌ error', JSON.stringify(error, null, 2));
      console.log('❌❌ error', JSON.stringify(err, null, 2));
    }
  };

  const onPressLeftButton = () => {
    goToPreviousStep();
  };

  const onPressRightButton = () => {
    // * if on last step, submit form
    if (isLastStep) {
      const formData = {
        ...placeInfo,
        coordinates: { latitude: placeInfo.coordinates.latitude, longitude: placeInfo.coordinates.longitude },
        floors,
      };
      console.log('🎉 formData 🎉', JSON.stringify(formData, null, 2));
      // const placeInput = {
      //   name: 'New test place',
      //   generalCategory: 'shopping',
      //   specificCategory: 'shopping_mall',
      //   coordinates: {
      //     latitude: 43.44545,
      //     longitude: 58.84895,
      //   },
      //   images: [],
      //   items: [],
      //   floors: [
      //     {
      //       floorCode: 'floor_1',
      //       order: 1,
      //       locations: [
      //         {
      //           description: 'new description',
      //           images: [],
      //           restrooms: [
      //             {
      //               gender: 'male',
      //               type: 'shared',
      //               images: [],
      //               toilet: {
      //                 standardCount: 1,
      //                 accessibleCount: 2,
      //               },
      //               urinal: {
      //                 standardCount: 3,
      //                 hasTroughUrinal: true,
      //               },
      //             },
      //           ],
      //         },
      //       ],
      //     },
      //   ],
      // };
      submitForm(formData); // submitForm(placeInput);
    }
    // * else, proceed to next step
    else {
      goToNextStep();
    }
  };

  // * show error messages when disabled right button is pressed
  const onPressRightButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0: // todo
        return;
      case 1:
        if (isPublicRestroom) {
          if (!placeInfo.name) setShowNameErrorMessage(true);
          if (!placeInfo.images.length) setShowPlacePhotoErrorMessage(true);
          if (!floors[0].locations[0].restrooms.length) setShowRestroomsErrorMessage(true);
        } else {
          !placeInfo.name && setShowNameErrorMessage(true);
          !placeInfo.generalCategory && setShowCategoryErrorMessage(true);
        }
        return;
      case 2: // todo for PlaceForm, not PublicRestroomForm
        return;
      case 3:
        return;
      default: // do nothing
        return;
    }
  };

  const onPressClose = () => {
    Alert.alert('Leave form?', 'All info will be lost.', [
      { text: 'Stay', onPress: () => console.log('Stay Pressed'), style: 'cancel' },
      { text: 'Leave', onPress: onClose }, // * close form modal
    ]);
  };

  // const getHeaderTitles = () => {
  //   switch (currentStepIndex) {
  //     case 0:
  //       return 'Drop Marker';
  //     case 1:
  //       return 'Place Info';
  //     case 2:
  //       return isPublicRestroom ? 'Restroom Info' : 'Locations Info';
  //     case 3:
  //       return 'Additional Info';
  //     default: // do nothing
  //       return 'THIS SHOULDNT SHOW EITHER';
  //   }
  // };

  const renderForm = () => {
    return isPublicRestroom ? (
      <PublicRestroomForm
        currentStepIndex={currentStepIndex}
        goToNextStep={goToNextStep}
        //
        placeInfo={placeInfo}
        setPlaceInfo={setPlaceInfo}
        showNameErrorMessage={showNameErrorMessage}
        setShowNameErrorMessage={setShowNameErrorMessage}
        showPlacePhotoErrorMessage={showPlacePhotoErrorMessage}
        setShowPlacePhotoErrorMessage={setShowPlacePhotoErrorMessage}
        showRestroomsErrorMessage={showRestroomsErrorMessage}
        setShowRestroomsErrorMessage={setShowRestroomsErrorMessage}
        //
        floors={floors}
        setFloors={setFloors}
      />
    ) : (
      <PlaceForm
        currentStepIndex={currentStepIndex}
        goToNextStep={goToNextStep}
        //
        placeInfo={placeInfo}
        setPlaceInfo={setPlaceInfo}
        showNameErrorMessage={showNameErrorMessage}
        setShowNameErrorMessage={setShowNameErrorMessage}
        showCategoryErrorMessage={showCategoryErrorMessage}
        setShowCategoryErrorMessage={setShowCategoryErrorMessage}
        //
        floors={floors}
        setFloors={setFloors}
      />
    );
  };

  return (
    <FullscreenModal
      // headerTitleText={getHeaderTitles()}
      headerTitleText={formHeaderTitles[currentStepIndex]}
      headerRightButtonIcon={'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
    >
      <View style={styles.progress_bar_wrapper}>
        <View
          style={[styles.progress_bar, { width: ((currentStepIndex + 1) / formHeaderTitles.length) * DEVICE_WIDTH }]}
        />
      </View>

      {renderForm()}

      {!isFirstStep && (
        <TwoButtons
          leftButtonText={'Back'}
          rightButtonText={isLastStep ? 'Submit' : 'Next'}
          isLeftButtonHidden={isFirstStep}
          isRightButtonDisabled={isButtonDisabled()}
          onPressLeftButton={onPressLeftButton}
          onPressRightButton={isButtonDisabled() ? onPressRightButtonDisabled : onPressRightButton}
        />
      )}
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  progress_bar_wrapper: {},
  progress_bar: {
    height: 4,
    backgroundColor: colors.BLUE,
  },
});

export default FormModal;
