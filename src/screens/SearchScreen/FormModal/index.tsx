import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { TwoButtons } from '@molecules';
import { FullscreenModal } from '@organisms';
import { LoadingModal } from '@templates';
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
  // todo: change images to imageUrls
  // todo: camera & photo library permission
  // todo: fix place.coordinates structure (remove latitudeDelta and longitudeDelta) -> it's very confusing right now
  // todo: need to add permissions stuff
  // todo: fix import route for PublicRestroom Place-related files

  * MAIN
  todo: add submitted/thankyou screen (show loading animation during submission)
  todo: refactor choosePhotoFromLibrary and uploadImage

  * LATER
  todo: create Google Maps API key for android
  todo: update installed libraries to latest versions
  todo (android): TwoButtons shows when keyboard is up -> fix this
  todo: PlaceAdditionalInfo -> ItemInput -> price format (00.00 for USD, 0,000 for KRW, etc.)
  todo: should be able to save progress via AsyncStorage
  todo: refactor isSubmitted-related code (messy + all over the place)
  todo: uncomment and use isSubmitted-related code if needed

  * AFTER FINISHING BETA VERSION
  todo (stretch): find a way to animate transition from one screen (unmount) to another (mount)
  todo: use Formik and Yup to handle form
  todo: add option to add tags to images
  todo: modify place categories -> OverlayModal
  todo: LocationInfo -> add OverlayModal showing all floor names in our db when user decides to select an uncommon floor -> user can select a floor
  todo: get rid of setState props and use handlers as props instead
  */

const PLACE_FORM_HEADER_TITLES = ['Drop Marker', 'Place Info', 'Locations Info', 'Additional Info'];
const PUBLIC_RESTROOM_FORM_HEADER_TITLES = ['Drop Marker', 'Restroom Info', 'Additional Info'];
let CREATE_PLACE_START_TIME: Date; // ! only used for logging time taken to fetch data

type FormModalProps = {
  isPublicRestroom: boolean;
  isVisible: boolean;
  onClose: () => void;
};

const FormModal = ({ isPublicRestroom, isVisible, onClose }: FormModalProps) => {
  const [createPlace, { data, error, loading }] = useMutation(CREATE_PLACE, {
    onCompleted: () => {
      console.log('⭐️✅⭐️✅ CREATE_PLACE onCompleted ⭐️✅⭐️✅');
      const CREATE_PLACE_END_TIME = new Date();
      const CREATE_PLACE_SECONDS = (CREATE_PLACE_END_TIME.getTime() - CREATE_PLACE_START_TIME.getTime()) / 1000;
      console.log('CREATE_PLACE *********', CREATE_PLACE_SECONDS, 'SECONDS *********');
      // setIsSubmitted(true);
      Alert.alert('Thank you!', 'Your submission has been sent.', [
        { text: 'Close', onPress: onClose }, // * close form modal
      ]);
    },
    onError: () => {
      console.log('CREATE_PLACE onError', error?.message);
      Alert.alert(`Error message: ${error?.message}`);
    },
  });

  // const [isSubmitted, setIsSubmitted] = useState(false); // ! delete if not used
  // const [loading, setLoading] = useState(false); // ! delete
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [place, setPlace] = useState({
    name: '', // Macys Herald Square
    areaName: null,
    generalCategory: '', // shopping
    specificCategory: '', // department_store
    coordinates: null, // or { latitude: null, longitude: null }
    // imageUrls: ['https://via.placeholder.com/130/ffd600/?text=1', 'https://via.placeholder.com/130/ffd600/?text=2'], // ['url']
    imageUrls: [], // ['url']
    items: [
      // {
      //   name: 'initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go',
      //   price: 15.01,
      //   currencyCode: 'USD', // 'USD', 'KRW'
      //   imageUrls: [], // only one image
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
    //       imageUrls: ['https://via.placeholder.com/130/008000/?text=1'],
    //       // imageUrls: [],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           imageUrls: ['https://via.placeholder.com/130/ffd600/?text=restroompic'],
    //           // imageUrls: [],
    //           urinal: { standardCount: 1, hasTroughUrinal: true },
    //           toilet: { standardCount: 1, accessibleCount: 1 },
    //         },
    //         {
    //           gender: 'male',
    //           type: 'private',
    //           roomCount: 3,
    //           imageUrls: [],
    //           urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
    //           toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           imageUrls: [],
    //           urinal: { standardCount: 2, hasTroughUrinal: true },
    //           toilet: { standardCount: 2, accessibleCount: 2 },
    //         },
    //       ],
    //     },
    //     {
    //       description: 'BBB',
    //       imageUrls: ['https://via.placeholder.com/130/008000/?text=2'],
    //       // imageUrls: [],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           imageUrls: [],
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
    //       imageUrls: ['https://via.placeholder.com/130/ff0000/?text=3'],
    //       // imageUrls: [],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           imageUrls: [],
    //           urinal: { standardCount: 4, hasTroughUrinal: false },
    //           toilet: { standardCount: 4, accessibleCount: 4 },
    //         },
    //         {
    //           gender: 'unisex',
    //           type: 'shared',
    //           imageUrls: [],
    //           urinal: { standardCount: 5, hasTroughUrinal: false },
    //           toilet: { standardCount: 5, accessibleCount: 5 },
    //         },
    //       ],
    //     },
    //     {
    //       description: 'BBB',
    //       imageUrls: ['https://via.placeholder.com/130/ff0000/?text=4'],
    //       // imageUrls: [],
    //       restrooms: [
    //         {
    //           gender: 'male',
    //           type: 'shared',
    //           imageUrls: [],
    //           urinal: { standardCount: 6, hasTroughUrinal: false },
    //           toilet: { standardCount: 6, accessibleCount: 6 },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           imageUrls: [],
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

  // console.log('⭐️ FormModal place:', JSON.stringify(place, null, 2));
  // console.log('⭐️ FormModal floors:', floors.length, JSON.stringify(floors, null, 2));

  // * if place is public restroom, update place category and floors state on mount
  useEffect(() => {
    if (isPublicRestroom) {
      setPlace((prevInfo) => ({ ...prevInfo, generalCategory: 'public', specificCategory: 'public_restroom' }));
      setFloors([
        {
          floorCode: 'single_floor',
          order: 0,
          locations: [{ description: 'single_location', imageUrls: [], restrooms: [] }],
        },
      ]);
    }
  }, []);

  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return !place.coordinates; // ! don't need this line tbh
      case 1:
        return isPublicRestroom
          ? !(place.name && place.imageUrls.length && floors[0].locations[0].restrooms.length)
          : !(place.name && place.generalCategory);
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
      // setLoading(true);
      // const result = {};
      // setTimeout(() => {
      //   // setLoading(false);
      //   setIsSubmitted(true);
      // }, 5000);
      CREATE_PLACE_START_TIME = new Date();
      const result = await createPlace({ variables: { place: formInfo } })
        .then(() => {
          console.log('result THEN');
        })
        .catch((err) => {
          console.log('result ERROR', err);
        })
        .finally(() => {
          console.log('result FINALLY');
        }); // // ! temporarily commented out
      console.log('🎉🎉 result', JSON.stringify(result, null, 2));
      // console.log('🎉🎉🎉 data', JSON.stringify(data, null, 2)); // ! delete (logs undefined)
    } catch (err) {
      console.log('❌❌❌ error', JSON.stringify(error, null, 2));
      console.log('❌❌ error', JSON.stringify(err, null, 2));
    }
  };

  const onPressLeftButton = () => {
    goToPreviousStep();
  };

  const onPressRightButton = () => {
    // if (isSubmitted) {
    //   onClose(); // * close form modal
    //   return;
    // }
    // * if on last step, submit form
    if (isLastStep) {
      const formData = { ...place, floors };
      console.log('🎉 formData 🎉', JSON.stringify(formData, null, 2));
      // ! delete
      // const placeInput = {
      //   name: 'Place #4 2/22 (hard code)',
      //   areaName: null,
      //   generalCategory: 'shopping',
      //   specificCategory: 'bodega',
      //   coordinates: {
      //     latitude: 40.746418,
      //     longitude: -73.98018,
      //   },
      //   imageUrls: [],
      //   items: [],
      //   floors: [
      //     {
      //       floorCode: 'floor_1',
      //       order: 0,
      //       locations: [
      //         {
      //           description: 'AAA',
      //           imageUrls: ['https://via.placeholder.com/130/008000/?text=1'],
      //           restrooms: [
      //             {
      //               gender: 'male',
      //               type: 'shared',
      //               imageUrls: ['https://via.placeholder.com/130/ffd600/?text=restroompic'],
      //               urinal: {
      //                 standardCount: 1,
      //                 hasTroughUrinal: true,
      //               },
      //               toilet: {
      //                 standardCount: 1,
      //                 accessibleCount: 1,
      //               },
      //             },
      //           ],
      //         },
      //       ],
      //     },
      //   ],
      // };
      // submitForm(placeInput);
      Alert.alert('Submit', 'Are you sure you want to submit?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => submitForm(formData) },
      ]);
      // submitForm(formData); // submitForm(placeInput);  // ! delete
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
          if (!place.name) setShowNameErrorMessage(true);
          if (!place.imageUrls.length) setShowPlacePhotoErrorMessage(true);
          if (!floors[0].locations[0].restrooms.length) setShowRestroomsErrorMessage(true);
        } else {
          !place.name && setShowNameErrorMessage(true);
          !place.generalCategory && setShowCategoryErrorMessage(true);
        }
        return;
      case 2: // todo for PlaceForm, not PublicRestroomForm
        console.log('LocationsInfo Disabled but showing error message button pressed');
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
    // if (isSubmitted) {
    //   return (
    //     <View style={styles.thank_you_screen}>
    //       <Text>Thank you for your submission! :)</Text>
    //     </View>
    //   );
    // }
    return isPublicRestroom ? (
      <PublicRestroomForm
        currentStepIndex={currentStepIndex}
        goToNextStep={goToNextStep}
        //
        place={place}
        setPlace={setPlace}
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
        place={place}
        setPlace={setPlace}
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
      // headerTitleText={isSubmitted ? 'Thank You' : formHeaderTitles[currentStepIndex]}
      // headerRightButtonIcon={isSubmitted ? undefined : 'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
    >
      <View style={styles.progress_bar_wrapper}>
        <View
          style={[styles.progress_bar, { width: ((currentStepIndex + 1) / formHeaderTitles.length) * DEVICE_WIDTH }]}
        />
      </View>

      {renderForm()}

      <>
        {!isFirstStep && (
          <TwoButtons
            leftButtonText={'Back'}
            rightButtonText={isLastStep ? 'Submit' : 'Next'}
            // rightButtonText={isSubmitted ? 'Close' : isLastStep ? 'Submit' : 'Next'}
            isRightButtonDisabled={isButtonDisabled()}
            onPressLeftButton={onPressLeftButton}
            onPressRightButton={isButtonDisabled() ? onPressRightButtonDisabled : onPressRightButton}
          />
        )}
      </>

      <LoadingModal isVisible={loading} backgroundColor={'blue'} opacity={0.5} />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  progress_bar_wrapper: {},
  progress_bar: {
    height: 4,
    backgroundColor: colors.BLUE,
  },

  // thank_you_screen: {
  //   flex: 1,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   borderColor: 'red',
  //   borderWidth: 5,
  // },
});

export default FormModal;
