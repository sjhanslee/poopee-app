import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, StyleSheet, View } from 'react-native';
import { useMutation } from '@apollo/client';
import { Text } from '@atoms';
import { TwoButtons } from '@molecules';
import { FullscreenModal } from '@organisms';
import { AdditionalInfoContent, CoordinatesInfoContent, LoadingModal } from '@templates';
import MainInfo from './MainInfo';
import LocationsInfo from './LocationsInfo';
import {
  AccessMethod,
  Coordinates,
  DayNumber,
  FloorInput,
  Gender,
  ItemInput,
  LocationInput,
  PlaceInput,
  RestroomInput,
  RestroomType,
} from '@types';
import { CREATE_PLACE } from '@gql';
import { colors, DEVICE_WIDTH, isProduction } from '@constants';
import { useTranslation } from '@hooks';

/*
  * DONE
  // todo: change floor name adding part to buttons + text input
  // todo: floor order prop (common floors only)
  // todo: add coordinates -> install google maps library
  // todo: SubmissionsScreen
  // todo: install item-dragging library for floors ordering
  // todo: apply Alerts in certain actions
  ㄴ when user presses on 'X' on top right, if there are provided info so far, show modal asking 'are you sure? you'll lose all your progress'
  // todo: show diff UI for restroom with added fixtures info/image/etc. in FormRestroomItem
  // todo: change images to imageUrls
  // todo: camera & photo library permission
  // todo: fix place.coordinates structure (remove latitudeDelta and longitudeDelta) -> it's very confusing right now
  // todo: need to add permissions stuff
  // todo: fix import route for PublicRestroom Place-related files
  // todo: create Google Maps API key for android
  // todo: add submitted/thankyou screen (show loading animation during submission)
  // todo: modify place categories
  // todo: get rid of setState props and use handlers as props instead

  * MAIN
  todo: REFACTOR
  todo: update installed libraries to latest versions
  todo: refactor choosePhotoFromLibrary and uploadImage

  * LATER
  todo: add translations to Alerts
  todo: ItemInput -> price format (00.00 for USD, 0,000 for KRW, etc.)
  todo: should be able to save progress via AsyncStorage
  todo: refactor isSubmitted-related code (messy + all over the place)
  todo: uncomment and use isSubmitted-related code if needed (currently all commented out)

  * AFTER FINISHING BETA VERSION
  todo (android): TwoButtons shows when keyboard is up -> fix this
  todo (stretch): find a way to animate transition from one screen (unmount) to another (mount)
  todo: use Formik and Yup to handle form
  todo: add option to add tags to images
  todo: LocationModal -> add OverlayModal showing all floor names in our db when user decides to select an uncommon floor -> user can select a floor
  */

const PLACE_FORM_HEADER_TITLES = ['drop_marker', 'place_info', 'locations_info', 'additional_info'];
const RESTROOM_BUILDING_FORM_HEADER_TITLES = ['drop_marker', 'restroom_info', 'additional_info'];
let CREATE_PLACE_START_TIME: Date; // ! only used for logging time taken to fetch data

interface FormModalProps {
  isRestroomBuilding: boolean;
  isVisible: boolean;
  onClose: () => void;
}

const FormModal = ({ isRestroomBuilding, isVisible, onClose }: FormModalProps) => {
  const { t } = useTranslation();

  // * ⭐️ GRAPHQL APOLLO CLIENT HOOK
  const [createPlace, { loading, error, data }] = useMutation(CREATE_PLACE, {
    onCompleted: () => {
      // console.log('⭐️✅⭐️✅ CREATE_PLACE onCompleted ⭐️✅⭐️✅');
      const CREATE_PLACE_END_TIME = new Date();
      const CREATE_PLACE_SECONDS = (CREATE_PLACE_END_TIME.getTime() - CREATE_PLACE_START_TIME.getTime()) / 1000;
      // console.log('CREATE_PLACE *********', CREATE_PLACE_SECONDS, 'SECONDS *********');
      // setIsSubmitted(true);
      Alert.alert('Thank you!', 'Your submission has been sent.', [
        { text: 'Close', onPress: onClose }, // * close form modal
      ]);
    },
    onError: () => {
      // console.log('CREATE_PLACE onError', error?.message);
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `FormModal CREATE_PLACE onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  // * ⭐️ STATES
  // const [isSubmitted, setIsSubmitted] = useState(false); // ! delete if not used
  // const [loading, setLoading] = useState(false); // ! delete
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [place, setPlace] = useState<PlaceInput>({
    name: '', // Macys Herald Square
    areaName: null,
    generalCategory: '', // shopping
    specificCategory: null, // department_store
    coordinates: null, // or { latitude: null, longitude: null }
    // imageUrls: ['https://via.placeholder.com/130/ffd600/?text=1', 'https://via.placeholder.com/130/ffd600/?text=2'], // ['url']
    imageUrls: [], // ['url']
    openingHours: {
      days: [
        { dayNumber: 0, timeRanges: null },
        { dayNumber: 1, timeRanges: null },
        { dayNumber: 2, timeRanges: null },
        { dayNumber: 3, timeRanges: null },
        { dayNumber: 4, timeRanges: null },
        { dayNumber: 5, timeRanges: null },
        { dayNumber: 6, timeRanges: null },
      ],
    },
    isFree: null,
    menu: { imageUrls: [] },
    items: [
      // {
      //   name: 'initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go',
      //   price: 15.01,
      //   currencyCode: 'USD', // 'USD', 'KRW'
      //   imageUrls: [], // only one image
      // },
    ],
    paymentOption: {
      isCashOnly: null,
      requiresTax: null,
    },
    accessMethods: [],
  });
  const [floors, setFloors] = useState<FloorInput[]>([
    // {
    //   floorCode: 'floor_1',
    //   order: 0,
    //   locations: [
    //     // {
    //     //   description: 'AAA',
    //     //   imageUrls: ['https://via.placeholder.com/130/008000/?text=1'],
    //     //   // imageUrls: [],
    //     //   restrooms: [
    //     //     {
    //     //       gender: 'male',
    //     //       type: 'shared',
    //     //       imageUrls: ['https://via.placeholder.com/130/ffd600/?text=restroompic'],
    //     //       // imageUrls: [],
    //     //       urinal: { standardCount: 1, hasTroughUrinal: true },
    //     //       toilet: { standardCount: 1, accessibleCount: 1 },
    //     //     },
    //     //     {
    //     //       gender: 'male',
    //     //       type: 'private',
    //     //       roomCount: 3,
    //     //       imageUrls: [],
    //     //       urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
    //     //       toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
    //     //     },
    //     //     {
    //     //       gender: 'female',
    //     //       type: 'shared',
    //     //       imageUrls: [],
    //     //       urinal: { standardCount: 2, hasTroughUrinal: true },
    //     //       toilet: { standardCount: 2, accessibleCount: 2 },
    //     //     },
    //     //   ],
    //     // },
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
    //           sink: { faucetCount: 2 },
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
    //           sink: { faucetCount: 3 },
    //         },
    //         {
    //           gender: 'unisex',
    //           type: 'shared',
    //           imageUrls: [],
    //           urinal: { standardCount: 5, hasTroughUrinal: false },
    //           toilet: { standardCount: 5, accessibleCount: 5 },
    //           sink: { faucetCount: 8 },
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
    //           type: 'private',
    //           imageUrls: [],
    //           roomCount: 1,
    //           urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
    //           toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
    //           sink: { hasFaucet: true },
    //         },
    //         {
    //           gender: 'female',
    //           type: 'shared',
    //           imageUrls: [],
    //           urinal: { standardCount: 7, hasTroughUrinal: false },
    //           toilet: { standardCount: 7, accessibleCount: 7 },
    //           sink: { faucetCount: 1 },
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

  // * ⭐️ VARIABLES
  const formHeaderTitles = isRestroomBuilding ? RESTROOM_BUILDING_FORM_HEADER_TITLES : PLACE_FORM_HEADER_TITLES;
  // console.log('⏰ FormModal formHeaderTitles:', formHeaderTitles);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === formHeaderTitles.length - 1;

  // console.log('⭐️ FormModal place:', JSON.stringify(place, null, 2));
  // console.log('⭐️ FormModal place.coordinates:', JSON.stringify(place.coordinates, null, 2));
  // console.log('⭐️ FormModal place.imageUrls:', JSON.stringify(place.imageUrls, null, 2));
  // console.log('⭐️ FormModal place.generalCategory:', place.generalCategory);
  // console.log('⭐️ FormModal place.specificCategory:', place.specificCategory);
  // console.log('⭐️ FormModal place.items:', JSON.stringify(place.items, null, 2));
  // console.log('⭐️ FormModal place.isFree:', JSON.stringify(place.isFree, null, 2));
  // console.log('⭐️ FormModal place.paymentOption:', JSON.stringify(place.paymentOption, null, 2));
  // console.log('⭐️ FormModal place.accessMethods:', JSON.stringify(place.accessMethods, null, 2));
  // console.log('⭐️ FormModal floors:', floors.length, JSON.stringify(floors, null, 2));

  const progressBarAnimation = useRef(new Animated.Value(0)).current;

  // * animate progress bar
  useEffect(() => {
    const newWidth = ((currentStepIndex + 1) / formHeaderTitles.length) * DEVICE_WIDTH;

    Animated.timing(progressBarAnimation, {
      toValue: newWidth,
      useNativeDriver: false, // Required for width animation
      duration: 300, // Adjust duration as needed
      delay: 200,
    }).start();
  }, [currentStepIndex]);

  // * ⭐️ USEEFFECTS
  // * if place is public restroom, update place category and floors state on mount
  useEffect(() => {
    if (isRestroomBuilding) {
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

  // * ⭐️ FUNCTIONS
  const isButtonDisabled = () => {
    switch (currentStepIndex) {
      case 0:
        return !place.coordinates; // ! don't need this line tbh
      case 1:
        return isRestroomBuilding ? !place.name : !(place.name && place.generalCategory);
      // todo: uncomment code below if we decide to make more fields required.
      // return isRestroomBuilding
      //   ? !(place.name && place.imageUrls.length && floors[0].locations[0].restrooms.length)
      //   : !(place.name && place.generalCategory);
      case 2:
        return false;
      // todo: uncomment code below if we decide to make more fields required.
      // return isRestroomBuilding ? false : !floors.length;
      case 3:
        return;
      default: // do nothing
        break;
    }
  };

  const goToPreviousStep = () => setCurrentStepIndex((prevStep) => prevStep - 1);
  const goToNextStep = () => setCurrentStepIndex((prevStep) => prevStep + 1);

  const submitForm = async (formInfo) => {
    try {
      CREATE_PLACE_START_TIME = new Date();
      await createPlace({ variables: { place: formInfo } });
      // const result = await createPlace({ variables: { place: formInfo } });
      // console.log('submitForm result:', JSON.stringify(result, null, 2));
    } catch (err) {
      // console.log('❌ submitForm error:', JSON.stringify(err, null, 2));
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
      // console.log('🎉 formData 🎉', JSON.stringify(formData, null, 2));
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
        if (isRestroomBuilding) {
          if (!place.name) setShowNameErrorMessage(true);
          // todo: uncomment code below if we decide to make more fields required.
          // if (!place.imageUrls.length) setShowPlacePhotoErrorMessage(true);
          // if (!floors[0].locations[0].restrooms.length) setShowRestroomsErrorMessage(true);
        } else {
          !place.name && setShowNameErrorMessage(true);
          !place.generalCategory && setShowCategoryErrorMessage(true);
        }
        return;
      case 2: // todo for PlaceForm, not PublicRestroomForm
        // console.log('LocationsInfo Disabled but showing error message button pressed');
        return;
      case 3:
        return;
      default: // do nothing
        return;
    }
  };

  const onPressClose = () => {
    Alert.alert(t('add_place_form.close_button_alert_title'), t('add_place_form.close_button_alert_subtitle'), [
      { text: t('add_place_form.stay'), style: 'cancel' },
      { text: t('add_place_form.leave'), onPress: onClose }, // * close form modal
    ]);
  };

  // * CoordinatesInfoContent
  const onUpdatePlaceCoordinates = (coordinates: Coordinates) => {
    setPlace((prevInfo) => ({ ...prevInfo, coordinates }));
  };

  // * PublicRestroomMainInfo, PlaceMainInfo
  const onChangePlaceName = (text: string) => {
    // console.log('onChangePlaceName:', text);
    setPlace((prevInfo) => ({ ...prevInfo, name: text }));
  };

  const onBlurPlaceNameField = () => {
    // console.log('onBlurPlaceNameField show error message?:', !place.name);
    setShowNameErrorMessage(!place.name);
  };

  const onUpdateCategories = (generalCategory: string, specificCategory: string | null) => {
    // console.log('onUpdateCategories:', generalCategory, specificCategory);
    setPlace((prevInfo) => ({ ...prevInfo, generalCategory, specificCategory }));
    showCategoryErrorMessage && setShowCategoryErrorMessage(false); // ! delete
  };

  // const onAddImage = (imageUrl: string) => {
  //   setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [imageUrl] }));
  // };
  const onAddImages = (imageUrls: string[]) => {
    // console.log('onAddImages:', JSON.stringify(imageUrls, null, 2));
    setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [...prevInfo.imageUrls, ...imageUrls] }));
    showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };

  // const onDeleteImage = () => setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [] }));
  const onDeleteImage = (selectedImageUrl: string) => {
    // console.log('onDeleteImage:', selectedImageUrl);
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl) };
    });
  };

  // (fixed setState ✅)
  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    // console.log('onReplaceImage:', prevImageUrl, newImageUrl);
    setPlace((prevInfo) => {
      const index = prevInfo.imageUrls.indexOf(prevImageUrl);
      const updatedImageUrls = [...prevInfo.imageUrls];
      updatedImageUrls.splice(index, 1, newImageUrl); // splice(start, deleteCount, item)
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageUrls: string[]) => {
    // console.log('onDragEndImageInput:', JSON.stringify(updatedImageUrls, null, 2));
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // todo: might have to refactor code for menu images-related functions -> not sure if updating state correctly (did it in a hurry)
  const onAddMenuImages = (imageUrls: string[]) => {
    // console.log('onAddImages:', JSON.stringify(imageUrls, null, 2));
    setPlace((prevInfo) => {
      return { ...prevInfo, menu: { ...prevInfo.menu, imageUrls: [...prevInfo.menu.imageUrls, ...imageUrls] } };
    });
    showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };

  // const onDeleteImage = () => setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [] }));
  const onDeleteMenuImage = (selectedImageUrl: string) => {
    // console.log('onDeleteImage:', selectedImageUrl);
    setPlace((prevInfo) => {
      return {
        ...prevInfo,
        menu: {
          ...prevInfo.menu,
          imageUrls: prevInfo.menu.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl),
        },
      };
    });
  };

  // (fixed setState ✅)
  const onReplaceMenuImage = (prevImageUrl: string, newImageUrl: string) => {
    // console.log('onReplaceImage:', prevImageUrl, newImageUrl);
    setPlace((prevInfo) => {
      const index = prevInfo.menu.imageUrls.indexOf(prevImageUrl);
      const updatedImageUrls = [...prevInfo.menu.imageUrls];
      updatedImageUrls.splice(index, 1, newImageUrl); // splice(start, deleteCount, item)
      return { ...prevInfo, menu: { ...prevInfo.menu, imageUrls: updatedImageUrls } };
    });
  };

  // todo: add logic checking if order changed
  const onDragEndMenuImageInput = (updatedImageUrls: string[]) => {
    // console.log('onDragEndImageInput:', JSON.stringify(updatedImageUrls, null, 2));
    setPlace((prevInfo) => {
      return { ...prevInfo, menu: { ...prevInfo.menu, imageUrls: updatedImageUrls } };
    });
  };

  // * selecting public restroom in MainInfo (fixed setState ✅)
  const onAddPublicRestroom = (gender: Gender, restroomType: RestroomType) => {
    // console.log('onAddPublicRestroom:', gender, restroomType);
    if (showRestroomsErrorMessage) {
      setShowRestroomsErrorMessage(false);
    }
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const isPrivateRestroom = restroomType === 'private';
      const newRestroom: RestroomInput = isPrivateRestroom
        ? {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            roomCount: 0,
            // general: {},
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            sink: { hasFaucet: false },
          }
        : {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            // general: {},
            toilet: { standardCount: 0, accessibleCount: 0 },
            urinal: { standardCount: 0, hasTroughUrinal: false },
            sink: { faucetCount: 0 },
          };
      const updatedRestrooms = [...prevFloors[0].locations[0].restrooms, newRestroom];
      const updatedLocations = [{ ...prevFloors[0].locations[0], restrooms: updatedRestrooms }];
      updatedFloors[0] = { ...prevFloors[0], locations: updatedLocations };
      return updatedFloors;
    });
  };

  // * deselecting public restroom in MainInfo (fixed setState ✅)
  const onRemovePublicRestroom = (restroomIndex: number) => {
    // console.log('onRemovePublicRestroom:', restroomIndex);
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const updatedRestrooms = [...prevFloors[0].locations[0].restrooms];
      updatedRestrooms.splice(restroomIndex, 1); // splice(start, deleteCount)
      const updatedLocations = [{ ...prevFloors[0].locations[0], restrooms: updatedRestrooms }];
      updatedFloors[0] = { ...prevFloors[0], locations: updatedLocations };
      return updatedFloors;
    });
    const restrooms = floors[0].locations[0].restrooms;
    if (!restrooms.length) {
      setShowRestroomsErrorMessage(true); // * if there are no restrooms, show error message
    }
  };

  // * adding public restroom images, fixture counts/booleans in MainInfo
  // (fixed setState ✅)
  const onEditPublicRestroom = (restroom: RestroomInput, restroomIndex: number) => {
    // console.log('onEditPublicRestroom:', restroomIndex, JSON.stringify(restroom, null, 2));
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const updatedRestrooms = [...prevFloors[0].locations[0].restrooms];
      updatedRestrooms[restroomIndex] = restroom;
      const updatedLocations = [...prevFloors[0].locations];
      updatedLocations[0] = { ...prevFloors[0].locations[0], restrooms: updatedRestrooms };
      updatedFloors[0] = { ...prevFloors[0], locations: updatedLocations };
      return updatedFloors;
    });
  };

  // * LocationsInfo
  // (fixed setState ✅)
  // todo: refactor into multiple setFloors - 3/14/2023
  const onAddLocation = (floorCode: string, location: LocationInput) => {
    // console.log('onAddLocation location:', JSON.stringify(location, null, 2));
    // const { description, imageUrls, restrooms } = location;
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
      const isNewFloor = floorIndex === -1;
      if (isNewFloor) {
        updatedFloors.push({
          floorCode,
          order: prevFloors.length,
          locations: [location],
        }); // * if new floor
      } else {
        // * if previously added floor
        const updatedLocations = [...prevFloors[floorIndex].locations, location];
        updatedFloors[floorIndex] = { ...prevFloors[floorIndex], locations: updatedLocations };
      }
      return updatedFloors;
    });
  };
  // todo: refactor into multiple setFloors - 3/14/2023
  // (fixed setState ✅)
  const onDeleteLocation = (floorCode: string, locationIndex: number) => {
    // console.log('onDeleteLocation floorCode', floorCode, 'locationIndex:', locationIndex);
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
      const isOnlyLocationOnFloor = prevFloors[floorIndex].locations.length === 1;
      if (isOnlyLocationOnFloor) {
        // * if only location on floor, delete floor object
        const newFloors = updatedFloors.filter((floor) => floor.floorCode !== floorCode);
        return newFloors;
      } else {
        // * if one of many locations on floor, delete location object
        const updatedLocations = updatedFloors[floorIndex].locations.filter(
          (location, index) => index !== locationIndex,
        );
        updatedFloors[floorIndex] = { ...prevFloors[floorIndex], locations: updatedLocations };
        return updatedFloors;
      }
    });
  };

  // todo: refactor into multiple setFloors - 3/14/2023
  // (fixed setState ✅)
  // * initialFloorCode and currentFloorCode can be the same
  // ! replaced initialFloorCode with selectedFloorCode, locationIndex with selectedLocationIndex
  const onEditLocation = (
    initialFloorCode: string,
    currentFloorCode: string,
    locationIndex: number, // initial index
    location: LocationInput,
  ) => {
    // console.log('onEditLocation location:', JSON.stringify(location, null, 2));
    // console.log('onEditLocation:');
    // const { description, imageUrls, restrooms } = location;
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const currentFloorIndex = prevFloors.findIndex((floor) => floor.floorCode === currentFloorCode);
      const initialFloorIndex = prevFloors.findIndex((floor) => floor.floorCode === initialFloorCode);
      const initialFloor = prevFloors[initialFloorIndex]; // const initialFloor = updatedFloors[initialFloorIndex];
      const initialFloorOrder = initialFloor.order;
      const initialFloorLocationCount = initialFloor.locations.length;
      const isOnlyLocationInInitialFloor = initialFloorLocationCount === 1;
      const changedFloorCode = initialFloorCode.length > 0 && initialFloorCode !== currentFloorCode;
      if (changedFloorCode) {
        // * 🅰️ if CHANGED floorCode
        const isNewFloor = currentFloorIndex === -1;
        if (isNewFloor) {
          // * 1️⃣ if changed to a new floor
          if (isOnlyLocationInInitialFloor) {
            // * 1️⃣-1️⃣ is the only location in the initial floor ✅
            updatedFloors.splice(initialFloorIndex, 1); // * remove initial floor from floors
            // * subtract 1 from order number for floors with initially higher order numbers
            updatedFloors.forEach((floor) => {
              const isFloorOrderHigher = floor.order > initialFloorOrder;
              isFloorOrderHigher && floor.order--;
            });
          } else {
            // * 1️⃣-2️⃣ is one of many locations in the initial floor ✅
            // ! replace with initialFloor if you can
            const updatedInitialFloorLocations = [...prevFloors[initialFloorIndex].locations];
            updatedInitialFloorLocations.splice(locationIndex, 1); // * remove location from initial floor
            updatedFloors[initialFloorIndex] = {
              ...prevFloors[initialFloorIndex],
              locations: updatedInitialFloorLocations,
            };
          }
          // * for BOTH 'only' and 'one of many' ✅
          const newFloorIndex = isOnlyLocationInInitialFloor ? prevFloors.length - 1 : prevFloors.length; // - 1 since initial floor object is being moved aka deleted first
          const updatedFloor = {
            floorCode: currentFloorCode,
            order: newFloorIndex,
            locations: [location],
          }; // ! temp order (or is it?)
          updatedFloors.splice(newFloorIndex, 0, updatedFloor); // * create new floor with new location
        } else {
          // * 2️⃣ if changed to another existing floor ✅
          // * for BOTH 'only' and 'one of many'
          // * add new location to the other existing floor
          const updatedCurrentFloorLocations = [...prevFloors[currentFloorIndex].locations, location];
          updatedFloors[currentFloorIndex] = {
            ...prevFloors[currentFloorIndex],
            locations: updatedCurrentFloorLocations,
          };
          if (isOnlyLocationInInitialFloor) {
            // * 2️⃣-1️⃣ is the only location in the initial floor ✅
            updatedFloors.splice(initialFloorIndex, 1); // * remove initial floor from floors
            // * subtract 1 from order number for floors with initially higher order numbers
            updatedFloors.forEach((floor) => {
              const isFloorOrderHigher = floor.order > initialFloorOrder;
              isFloorOrderHigher && floor.order--;
            });
          } else {
            // * 2️⃣-2️⃣ is one of many locations in the initial floor
            const updatedInitialFloorLocations = [...prevFloors[initialFloorIndex].locations];
            updatedInitialFloorLocations.splice(locationIndex, 1); // * remove location from initial floor
            updatedFloors[initialFloorIndex] = {
              ...prevFloors[initialFloorIndex],
              locations: updatedInitialFloorLocations,
            };
          }
        }
      } else {
        // * 🅱️ if SAME floorCode ✅
        const updatedCurrentFloorLocations = [...prevFloors[currentFloorIndex].locations];
        updatedCurrentFloorLocations[locationIndex] = location;
        updatedFloors[currentFloorIndex] = {
          ...prevFloors[currentFloorIndex],
          locations: updatedCurrentFloorLocations,
        };
      }
      return updatedFloors;
    });
  };
  const onDragEndFloorButton = (updatedFloorsData: FloorInput[]) => {
    // console.log('onDragEndFloorButton updatedFloorsData:', JSON.stringify(updatedFloorsData, null, 2));
    setFloors((prevFloors) => {
      const updatedFloors = updatedFloorsData.map((floor, index) => ({ ...floor, order: index }));
      return updatedFloors;
    });
  };

  const onUpdateFreeState = (pressedButtonState: boolean) => {
    setPlace((prevInfo) => {
      return { ...prevInfo, isFree: prevInfo.isFree === pressedButtonState ? null : pressedButtonState };
    });
  };

  const onUpdateTaxState = (pressedButtonState: boolean) => {
    setPlace((prevInfo) => {
      return {
        ...prevInfo,
        paymentOption: {
          ...prevInfo.paymentOption,
          requiresTax: prevInfo.paymentOption.requiresTax === pressedButtonState ? null : pressedButtonState,
        },
      };
    });
  };

  const onUpdateCashOnlyState = (pressedButtonState: boolean) => {
    setPlace((prevInfo) => {
      return {
        ...prevInfo,
        paymentOption: {
          ...prevInfo.paymentOption,
          isCashOnly: prevInfo.paymentOption.isCashOnly === pressedButtonState ? null : pressedButtonState,
        },
      };
    });
  };

  // todo: add logic checking if string converted to number form works fine (ex. '34ffj' -> NaN, '34' -> 34)
  // (fixed setState ✅)
  const onAddItem = (item: ItemInput) => {
    // console.log('onAddItem:');
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = [...prevInfo.items];
      updatedItems.push({ ...item, price: Number(item.price) });
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });
  };

  // * AdditionalInfoContent
  // (openingHours[dayNumber].timeRanges ?? []).push(newTimeRange) // -> Josh's code
  const onAddOpeningHours = (dayNum: DayNumber) => {
    setPlace((prevInfo) => {
      // console.log('1️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      const updatedOpeningHours = { ...prevInfo.openingHours };
      const updatedWeeklyOpeningHours = [...updatedOpeningHours.days];
      const updatedDay = {
        ...updatedWeeklyOpeningHours[dayNum],
        timeRanges:
          updatedWeeklyOpeningHours[dayNum].timeRanges !== null
            ? [...updatedWeeklyOpeningHours[dayNum].timeRanges, { openTime: '', closeTime: '' }]
            : [{ openTime: '', closeTime: '' }],
      };
      updatedWeeklyOpeningHours[dayNum] = updatedDay;
      updatedOpeningHours.days = updatedWeeklyOpeningHours;
      // console.log('updatedOpeningHours:', JSON.stringify(updatedOpeningHours, null, 2));
      // console.log('2️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      return { ...prevInfo, openingHours: updatedOpeningHours };
    });
  };

  const onDeleteOpeningHours = (dayNum: DayNumber, timeRangeIndex: number) => {
    setPlace((prevInfo) => {
      // console.log('1️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      const updatedOpeningHours = { ...prevInfo.openingHours };
      const updatedWeeklyOpeningHours = [...updatedOpeningHours.days];
      const updatedDay = {
        ...updatedWeeklyOpeningHours[dayNum],
        timeRanges:
          updatedWeeklyOpeningHours[dayNum].timeRanges.length === 1
            ? null
            : updatedWeeklyOpeningHours[dayNum].timeRanges?.filter((timeRange, index) => timeRangeIndex !== index),
      };
      updatedWeeklyOpeningHours[dayNum] = updatedDay;
      updatedOpeningHours.days = updatedWeeklyOpeningHours;
      // console.log('updatedOpeningHours:', JSON.stringify(updatedOpeningHours, null, 2));
      // console.log('2️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      return { ...prevInfo, openingHours: updatedOpeningHours };
    });
  };

  const onEditOpeningHours = (
    dayNum: DayNumber,
    timeRangeIndex: number,
    timeType: 'openTime' | 'closeTime',
    timeInput: string,
  ) => {
    // console.log('onEditOpeningHours:', 'dayNum', dayNum, 'timeRangeIndex', timeRangeIndex, timeType, timeInput);
    setPlace((prevInfo) => {
      // console.log('1️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      const updatedOpeningHours = { ...prevInfo.openingHours };
      const updatedWeeklyOpeningHours = [...updatedOpeningHours.days];
      const updatedTimeRanges = [...updatedWeeklyOpeningHours[dayNum].timeRanges];
      const updatedTimeRange = { ...updatedTimeRanges[timeRangeIndex], [timeType]: timeInput };
      // console.log('updatedTimeRange:', JSON.stringify(updatedTimeRange, null, 2));
      updatedTimeRanges[timeRangeIndex] = updatedTimeRange;
      const updatedDay = {
        ...updatedWeeklyOpeningHours[dayNum],
        timeRanges: updatedTimeRanges,
      };
      updatedWeeklyOpeningHours[dayNum] = updatedDay;
      updatedOpeningHours.days = updatedWeeklyOpeningHours;
      // console.log('updatedOpeningHours:', JSON.stringify(updatedOpeningHours, null, 2));
      // console.log('2️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      return { ...prevInfo, openingHours: updatedOpeningHours };
    });
  };

  const onToggleOpeningHoursOpenAllDayState = (dayNum: DayNumber) => {
    setPlace((prevInfo) => {
      // console.log('1️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      const updatedOpeningHours = { ...prevInfo.openingHours };
      const updatedWeeklyOpeningHours = [...updatedOpeningHours.days];
      const updatedDay = {
        ...updatedWeeklyOpeningHours[dayNum],
        timeRanges:
          updatedWeeklyOpeningHours[dayNum].timeRanges !== null ? null : [{ openTime: '00:00', closeTime: '24:00' }],
      };
      updatedWeeklyOpeningHours[dayNum] = updatedDay;
      updatedOpeningHours.days = updatedWeeklyOpeningHours;
      // console.log('updatedOpeningHours:', JSON.stringify(updatedOpeningHours, null, 2));
      // console.log('2️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      return { ...prevInfo, openingHours: updatedOpeningHours };
    });
  };

  const onToggleOpeningHoursClosedState = (dayNum: DayNumber) => {
    setPlace((prevInfo) => {
      // console.log('1️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      const updatedOpeningHours = { ...prevInfo.openingHours };
      const updatedWeeklyOpeningHours = [...updatedOpeningHours.days];
      const updatedDay = {
        ...updatedWeeklyOpeningHours[dayNum],
        timeRanges: updatedWeeklyOpeningHours[dayNum].timeRanges !== null ? null : [],
      };
      updatedWeeklyOpeningHours[dayNum] = updatedDay;
      updatedOpeningHours.days = updatedWeeklyOpeningHours;
      // console.log('updatedOpeningHours:', JSON.stringify(updatedOpeningHours, null, 2));
      // console.log('2️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      return { ...prevInfo, openingHours: updatedOpeningHours };
    });
  };

  // (fixed setState ✅)
  const onDeleteItem = (itemIndex: number) => {
    // console.log('onDeleteItem itemIndex:', itemIndex);
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = prevInfo.items.filter((item, index) => index !== itemIndex);
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });
  };

  // todo: add logic checking if string converted to number form works fine (ex. '34ffj' -> NaN, '34' -> 34)
  // (fixed setState ✅)
  const onEditItem = (itemIndex: number, item: ItemInput) => {
    // console.log('onEditItem:', itemIndex, JSON.stringify(item, null, 2));
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = [...prevInfo.items];
      updatedItems[itemIndex] = { ...item, price: Number(item.price) };
      updatedInfo.items = updatedItems;
      return updatedInfo;
    });
  };

  // const onDragEndItemInput = (updatedItems) => {
  //   console.log('onDragEndItemInput:');
  //   setPlace((prevInfo) => {
  //     return { ...prevInfo, items: updatedItems };
  //   });
  // };

  const onChangeAccessMethod = (accessMethod: AccessMethod | 'n_a') => {
    // console.log('onChangeAccessMethod accessMethod:', accessMethod);
    // * if N/A is selected, empty array
    if (accessMethod === 'n_a') {
      setPlace((prevInfo) => {
        return { ...prevInfo, accessMethods: [] };
      });
      return;
    }
    const isSelecting: boolean = !place.accessMethods.includes(accessMethod);
    // * if selecting a method, add method to array
    if (isSelecting) {
      setPlace((prevInfo) => {
        return { ...prevInfo, accessMethods: [...prevInfo.accessMethods, accessMethod] };
      });
    } else {
      // * if deselecting a method, remove method from array
      setPlace((prevInfo) => {
        return { ...prevInfo, accessMethods: prevInfo.accessMethods.filter((method) => method !== accessMethod) };
      });
    }
  };

  const renderForm = () => {
    // if (isSubmitted) {
    //   return (
    //     <View style={styles.thank_you_screen}>
    //       <Text>Thank you for your submission! :)</Text>
    //     </View>
    //   );
    // }
    switch (currentStepIndex) {
      case 0:
        return (
          <CoordinatesInfoContent
            initialPlaceCoordinates={place.coordinates}
            onUpdatePlaceCoordinates={onUpdatePlaceCoordinates}
            onNext={goToNextStep} // ! naming
          />
        );
      case 1:
        return (
          <MainInfo
            isRestroomBuilding={isRestroomBuilding}
            placeName={place.name}
            placeGeneralCategory={place.generalCategory}
            placeSpecificCategory={place.specificCategory}
            placeImageUrls={place.imageUrls}
            restrooms={floors[0]?.locations[0].restrooms} // * PUBLIC RESTROOM
            showNameErrorMessage={showNameErrorMessage}
            showCategoryErrorMessage={showCategoryErrorMessage} // * STANDARD PLACE
            setShowCategoryErrorMessage={setShowCategoryErrorMessage} // !
            showPlacePhotoErrorMessage={showPlacePhotoErrorMessage} // * PUBLIC RESTROOM
            showRestroomsErrorMessage={showRestroomsErrorMessage} // * PUBLIC RESTROOM
            onChangePlaceName={onChangePlaceName}
            onBlurPlaceNameField={onBlurPlaceNameField}
            onUpdateCategories={onUpdateCategories} // * STANDARD PLACE
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput} // * STANDARD PLACE
            onAddPublicRestroom={onAddPublicRestroom} // * PUBLIC RESTROOM
            onRemovePublicRestroom={onRemovePublicRestroom} // * PUBLIC RESTROOM
            onEditPublicRestroom={onEditPublicRestroom} // * PUBLIC RESTROOM
          />
        );
      case 2:
        return isRestroomBuilding ? (
          <AdditionalInfoContent
            openingHours={place.openingHours}
            isFree={place.isFree}
            menu={place.menu}
            items={place.items}
            paymentOption={place.paymentOption}
            accessMethods={place.accessMethods}
            onAddOpeningHours={onAddOpeningHours}
            onDeleteOpeningHours={onDeleteOpeningHours}
            onEditOpeningHours={onEditOpeningHours}
            onToggleOpeningHoursOpenAllDayState={onToggleOpeningHoursOpenAllDayState}
            onToggleOpeningHoursClosedState={onToggleOpeningHoursClosedState}
            onUpdateFreeState={onUpdateFreeState}
            onUpdateTaxState={onUpdateTaxState}
            onUpdateCashOnlyState={onUpdateCashOnlyState}
            onAddImages={onAddMenuImages}
            onDeleteImage={onDeleteMenuImage}
            onReplaceImage={onReplaceMenuImage}
            onDragEndImageInput={onDragEndMenuImageInput}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onEditItem={onEditItem}
            onChangeAccessMethod={onChangeAccessMethod}
          />
        ) : (
          <LocationsInfo
            floors={floors} // * STANDARD PLACE
            onAddLocation={onAddLocation} // * STANDARD PLACE
            onDeleteLocation={onDeleteLocation} // * STANDARD PLACE
            onEditLocation={onEditLocation} // * STANDARD PLACE
            onDragEndFloorButton={onDragEndFloorButton} // * STANDARD PLACE
          />
        );
      case 3:
        if (!isRestroomBuilding) {
          return (
            <AdditionalInfoContent
              openingHours={place.openingHours}
              isFree={place.isFree}
              menu={place.menu}
              items={place.items}
              paymentOption={place.paymentOption}
              accessMethods={place.accessMethods}
              onAddOpeningHours={onAddOpeningHours}
              onDeleteOpeningHours={onDeleteOpeningHours}
              onEditOpeningHours={onEditOpeningHours}
              onToggleOpeningHoursOpenAllDayState={onToggleOpeningHoursOpenAllDayState}
              onToggleOpeningHoursClosedState={onToggleOpeningHoursClosedState}
              onUpdateFreeState={onUpdateFreeState}
              onUpdateTaxState={onUpdateTaxState}
              onUpdateCashOnlyState={onUpdateCashOnlyState}
              onAddImages={onAddMenuImages}
              onDeleteImage={onDeleteMenuImage}
              onReplaceImage={onReplaceMenuImage}
              onDragEndImageInput={onDragEndMenuImageInput}
              onAddItem={onAddItem}
              onDeleteItem={onDeleteItem}
              onEditItem={onEditItem}
              onChangeAccessMethod={onChangeAccessMethod}
            />
          );
        }
        return <Text>THIS SHOULDN'T SHOW 1</Text>;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDN'T SHOW 2</Text>;
    }
  };

  return (
    <FullscreenModal
      headerTitleText={t(`add_place_form.${formHeaderTitles[currentStepIndex]}`)}
      headerRightButtonIcon={'clear'}
      // headerTitleText={isSubmitted ? 'Thank You' : formHeaderTitles[currentStepIndex]}
      // headerRightButtonIcon={isSubmitted ? undefined : 'clear'}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
    >
      <View style={styles.progress_bar_wrapper}>
        <Animated.View
          style={[styles.progress_bar, { width: progressBarAnimation }]}
          // style={[styles.progress_bar, { width: ((currentStepIndex + 1) / formHeaderTitles.length) * DEVICE_WIDTH }]}
        />
      </View>

      {renderForm()}

      <>
        {!isFirstStep && (
          <TwoButtons
            leftButtonText={t('common.back')}
            rightButtonText={isLastStep ? t('common.submit') : t('common.next')}
            // rightButtonText={isSubmitted ? 'Close' : isLastStep ? 'Submit' : 'Next'}
            isRightButtonDisabled={isButtonDisabled()}
            onPressLeftButton={onPressLeftButton}
            // onPressRightButton={onPressRightButton}
            onPressRightButton={isButtonDisabled() ? onPressRightButtonDisabled : onPressRightButton}
          />
        )}
      </>

      <LoadingModal isVisible={loading} opacity={0.5} />
    </FullscreenModal>
  );
};

const styles = StyleSheet.create({
  progress_bar_wrapper: {
    backgroundColor: colors.WHITE,
  },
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
