import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useMutation } from '@apollo/client';
import { Text } from '@atoms';
import { TwoButtons } from '@molecules';
import { FullscreenModal } from '@organisms';
import { AdditionalInfoContent, CoordinatesInfoContent, LoadingModal } from '@templates';
import PlaceMainInfo from './PlaceMainInfo';
import PublicRestroomMainInfo from './PublicRestroomMainInfo';
import LocationsInfo from './LocationsInfo';
import {
  Coordinates,
  FloorInput,
  Gender,
  ItemInput,
  LocationInput,
  PlaceInput,
  RestroomInput,
  RestroomType,
} from '@types';
import { CREATE_PLACE } from '@gql';
import { colors, DEVICE_WIDTH } from '@constants';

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
  // todo: create Google Maps API key for android
  // todo: add submitted/thankyou screen (show loading animation during submission)


  * MAIN
  todo: REFACTOR
  todo: update installed libraries to latest versions
  todo: refactor choosePhotoFromLibrary and uploadImage

  * LATER
  todo: PlaceAdditionalInfo -> ItemInput -> price format (00.00 for USD, 0,000 for KRW, etc.)
  todo: should be able to save progress via AsyncStorage
  todo: refactor isSubmitted-related code (messy + all over the place)
  todo: uncomment and use isSubmitted-related code if needed (currently all commented out)

  * AFTER FINISHING BETA VERSION
  todo (android): TwoButtons shows when keyboard is up -> fix this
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

interface FormModalProps {
  isPublicRestroom: boolean;
  isVisible: boolean;
  onClose: () => void;
}

const FormModal = ({ isPublicRestroom, isVisible, onClose }: FormModalProps) => {
  // * ⭐️ GRAPHQL APOLLO CLIENT HOOK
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

  // * ⭐️ STATES
  // const [isSubmitted, setIsSubmitted] = useState(false); // ! delete if not used
  // const [loading, setLoading] = useState(false); // ! delete
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [place, setPlace] = useState<PlaceInput>({
    name: ' Macys Herald Square', // Macys Herald Square
    areaName: null,
    generalCategory: 'shopping', // shopping
    specificCategory: null, // department_store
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
  const [floors, setFloors] = useState<FloorInput[]>([
    {
      floorCode: 'floor_1',
      order: 0,
      locations: [
        // {
        //   description: 'AAA',
        //   imageUrls: ['https://via.placeholder.com/130/008000/?text=1'],
        //   // imageUrls: [],
        //   restrooms: [
        //     {
        //       gender: 'male',
        //       type: 'shared',
        //       imageUrls: ['https://via.placeholder.com/130/ffd600/?text=restroompic'],
        //       // imageUrls: [],
        //       urinal: { standardCount: 1, hasTroughUrinal: true },
        //       toilet: { standardCount: 1, accessibleCount: 1 },
        //     },
        //     {
        //       gender: 'male',
        //       type: 'private',
        //       roomCount: 3,
        //       imageUrls: [],
        //       urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
        //       toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
        //     },
        //     {
        //       gender: 'female',
        //       type: 'shared',
        //       imageUrls: [],
        //       urinal: { standardCount: 2, hasTroughUrinal: true },
        //       toilet: { standardCount: 2, accessibleCount: 2 },
        //     },
        //   ],
        // },
        {
          description: 'BBB',
          imageUrls: ['https://via.placeholder.com/130/008000/?text=2'],
          // imageUrls: [],
          restrooms: [
            {
              gender: 'male',
              type: 'shared',
              imageUrls: [],
              urinal: { standardCount: 3, hasTroughUrinal: false },
              toilet: { standardCount: 3, accessibleCount: 3 },
            },
          ],
        },
      ],
    },
    {
      floorCode: 'floor_2',
      order: 1,
      locations: [
        {
          description: 'AAA',
          imageUrls: ['https://via.placeholder.com/130/ff0000/?text=3'],
          // imageUrls: [],
          restrooms: [
            {
              gender: 'male',
              type: 'shared',
              imageUrls: [],
              urinal: { standardCount: 4, hasTroughUrinal: false },
              toilet: { standardCount: 4, accessibleCount: 4 },
            },
            {
              gender: 'unisex',
              type: 'shared',
              imageUrls: [],
              urinal: { standardCount: 5, hasTroughUrinal: false },
              toilet: { standardCount: 5, accessibleCount: 5 },
            },
          ],
        },
        {
          description: 'BBB',
          imageUrls: ['https://via.placeholder.com/130/ff0000/?text=4'],
          // imageUrls: [],
          restrooms: [
            {
              gender: 'male',
              type: 'shared',
              imageUrls: [],
              urinal: { standardCount: 6, hasTroughUrinal: false },
              toilet: { standardCount: 6, accessibleCount: 6 },
            },
            {
              gender: 'female',
              type: 'shared',
              imageUrls: [],
              urinal: { standardCount: 7, hasTroughUrinal: false },
              toilet: { standardCount: 7, accessibleCount: 7 },
            },
          ],
        },
      ],
    },
  ]);
  const [showNameErrorMessage, setShowNameErrorMessage] = useState(false);
  const [showCategoryErrorMessage, setShowCategoryErrorMessage] = useState(false);
  const [showPlacePhotoErrorMessage, setShowPlacePhotoErrorMessage] = useState(false);
  const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);

  // * ⭐️ VARIABLES
  const formHeaderTitles = isPublicRestroom ? PUBLIC_RESTROOM_FORM_HEADER_TITLES : PLACE_FORM_HEADER_TITLES;
  // console.log('⏰ FormModal formHeaderTitles:', formHeaderTitles);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === formHeaderTitles.length - 1;

  // console.log('⭐️ FormModal place:', JSON.stringify(place, null, 2));
  // console.log('⭐️ FormModal place.coordinates:', JSON.stringify(place.coordinates, null, 2));
  // console.log('⭐️ FormModal place.imageUrls:', JSON.stringify(place.imageUrls, null, 2));
  // console.log('⭐️ FormModal place.generalCategory:', place.generalCategory);
  // console.log('⭐️ FormModal place.specificCategory:', place.specificCategory);
  // console.log('⭐️ FormModal place.items:', JSON.stringify(place.items, null, 2));
  console.log('⭐️ FormModal floors:', floors.length, JSON.stringify(floors, null, 2));

  // * ⭐️ USEEFFECTS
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

  // * ⭐️ FUNCTIONS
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

  const goToPreviousStep = () => setCurrentStepIndex((prevStep) => prevStep - 1);
  const goToNextStep = () => setCurrentStepIndex((prevStep) => prevStep + 1);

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

  // * CoordinatesInfoContent
  const onUpdatePlaceCoordinates = (coordinates: Coordinates) => {
    setPlace((prevInfo) => ({ ...prevInfo, coordinates }));
  };

  // * PublicRestroomMainInfo, PlaceMainInfo
  const onChangePlaceName = (text: string) => {
    console.log('onChangePlaceName:', text);
    setPlace((prevInfo) => ({ ...prevInfo, name: text }));
  };

  const onBlurPlaceNameField = () => {
    console.log('onBlurPlaceNameField show error message?:', !place.name);
    setShowNameErrorMessage(!place.name);
  };

  const onUpdateCategories = (generalCategory: string, specificCategory: string | null) => {
    console.log('onUpdateCategories:', generalCategory, specificCategory);
    setPlace((prevPlace) => ({ ...prevPlace, generalCategory, specificCategory }));
    showCategoryErrorMessage && setShowCategoryErrorMessage(false); // ! delete
  };

  // const onAddImage = (imageUrl: string) => {
  //   setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [imageUrl] }));
  // };
  const onAddImages = (imageUrls: string[]) => {
    console.log('onAddImages:', JSON.stringify(imageUrls, null, 2));
    setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [...prevInfo.imageUrls, ...imageUrls] }));
    showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };

  // const onDeleteImage = () => setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [] }));
  const onDeleteImage = (selectedImageUrl: string) => {
    console.log('onDeleteImage:', selectedImageUrl);
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl) };
    });
  };

  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    console.log('onReplaceImage:', prevImageUrl, newImageUrl);
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const index = updatedInfo.imageUrls.indexOf(prevImageUrl);
      updatedInfo.imageUrls[index] = newImageUrl;
      return updatedInfo;
    });
  };

  // todo: add logic checking if order changed
  const onDragEndImageInput = (updatedImageUrls: string[]) => {
    console.log('onDragEndImageInput:', JSON.stringify(updatedImageUrls, null, 2));
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: updatedImageUrls };
    });
  };

  // * selecting restroom in PublicRestroomMainInfo
  const onAddPublicRestroom = (gender: Gender, restroomType: RestroomType) => {
    console.log('onAddPublicRestroom:', gender, restroomType);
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
            urinal: { hasStandardUrinal: false, hasTroughUrinal: false },
            toilet: { hasStandardToilet: false, hasAccessibleToilet: false },
            // sink: { hasFaucet: false },
          }
        : {
            gender: gender,
            type: restroomType,
            imageUrls: [],
            // general: {},
            urinal: { standardCount: 0, hasTroughUrinal: false },
            toilet: { standardCount: 0, accessibleCount: 0 },
            // sink: { faucetCount: 0 },
          };
      const updatedRestrooms = [...prevFloors[0].locations[0].restrooms, newRestroom];
      const updatedLocations = [{ ...prevFloors[0].locations[0], restrooms: updatedRestrooms }];
      updatedFloors[0] = { ...prevFloors[0], locations: updatedLocations };
      // console.log('1️⃣ prevFloors:', JSON.stringify(prevFloors, null, 2));
      // console.log('2️⃣ updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      return updatedFloors;
    });
  };

  // * deselecting restroom in PublicRestroomMainInfo
  const onRemovePublicRestroom = (restroomIndex: number) => {
    console.log('onRemovePublicRestroom:', restroomIndex);
    // * update floors state
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const updatedRestrooms = [...prevFloors[0].locations[0].restrooms];
      updatedRestrooms.splice(restroomIndex, 1); // splice(start, deleteCount)
      const updatedLocations = [{ ...prevFloors[0].locations[0], restrooms: updatedRestrooms }];
      updatedFloors[0] = { ...prevFloors[0], locations: updatedLocations };
      // console.log('1️⃣ prevFloors:', JSON.stringify(prevFloors, null, 2));
      // console.log('2️⃣ updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      return updatedFloors;
    });
    const restrooms = floors[0].locations[0].restrooms;
    if (!restrooms.length) {
      setShowRestroomsErrorMessage(true); // * if there are no restrooms, show error message
    }
  };

  // * adding restroom images, fixture counts/booleans in PublicRestroomMainInfo
  const onEditPublicRestroom = (restroomIndex: number, restroom: RestroomInput) => {
    // console.log('onEditPublicRestroom:', restroomIndex, JSON.stringify(restroom, null, 2));
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const updatedRestrooms = [...prevFloors[0].locations[0].restrooms];
      updatedRestrooms[restroomIndex] = restroom;
      const updatedLocations = [...prevFloors[0].locations];
      updatedLocations[0] = { ...prevFloors[0].locations[0], restrooms: updatedRestrooms };
      updatedFloors[0] = { ...prevFloors[0], locations: updatedLocations };
      // console.log('1️⃣ prevFloors:', JSON.stringify(prevFloors, null, 2));
      // console.log('2️⃣ updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      return updatedFloors;
    });
  };

  // * PlaceMainInfo -> LocationsInfo
  // todo: refactor into multiple setFloors - 3/14/2023
  const onAddLocation = (floorCode: string, location: LocationInput) => {
    console.log('onAddLocation location:', JSON.stringify(location, null, 2));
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
      // console.log('1️⃣ prevFloors:', JSON.stringify(prevFloors, null, 2));
      // console.log('2️⃣ updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      return updatedFloors;
    });
  };
  // todo: refactor into multiple setFloors - 3/14/2023
  const onDeleteLocation = (floorCode: string, locationIndex: number) => {
    console.log('onDeleteLocation floorCode', floorCode, 'locationIndex:', locationIndex);
    setFloors((prevFloors) => {
      const updatedFloors = [...prevFloors];
      const floorIndex = prevFloors.findIndex((floor) => floor.floorCode === floorCode);
      const isOnlyLocationOnFloor = prevFloors[floorIndex].locations.length === 1;
      if (isOnlyLocationOnFloor) {
        // * if only location on floor, delete floor object
        const newFloors = updatedFloors.filter((floor) => floor.floorCode !== floorCode);
        // console.log('1️⃣ 1 prevFloors:', JSON.stringify(prevFloors, null, 2));
        // console.log('2️⃣ 1 newFloors:', JSON.stringify(newFloors, null, 2));
        return newFloors;
      } else {
        // * if one of many locations on floor, delete location object
        const updatedLocations = updatedFloors[floorIndex].locations.filter(
          (location, index) => index !== locationIndex,
        );
        updatedFloors[floorIndex] = { ...prevFloors[floorIndex], locations: updatedLocations };
        // console.log('1️⃣ 2 prevFloors:', JSON.stringify(prevFloors, null, 2));
        // console.log('2️⃣ 2 updatedFloors:', JSON.stringify(updatedFloors, null, 2));
        return updatedFloors;
      }
    });
  };

  // todo: refactor into multiple setFloors - 3/14/2023
  // * initialFloorCode and currentFloorCode can be the same
  // ! replaced initialFloorCode with selectedFloorCode, locationIndex with selectedLocationIndex
  const onEditLocation = (
    initialFloorCode: string,
    currentFloorCode: string,
    locationIndex: number, // initial index
    location: LocationInput,
  ) => {
    console.log('onEditLocation location:', JSON.stringify(location, null, 2));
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
            // console.log('1️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
            // console.log('1️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
          } else {
            // * 1️⃣-2️⃣ is one of many locations in the initial floor ✅
            // ! replace with initialFloor if you can
            const updatedInitialFloorLocations = [...prevFloors[initialFloorIndex].locations];
            updatedInitialFloorLocations.splice(locationIndex, 1); // * remove location from initial floor
            updatedFloors[initialFloorIndex] = {
              ...prevFloors[initialFloorIndex],
              locations: updatedInitialFloorLocations,
            };
            // console.log('2️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
            // console.log('2️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
          }
          // * for BOTH 'only' and 'one of many' ✅
          const newFloorIndex = isOnlyLocationInInitialFloor ? prevFloors.length - 1 : prevFloors.length; // - 1 since initial floor object is being moved aka deleted first
          const updatedFloor = {
            floorCode: currentFloorCode,
            order: newFloorIndex,
            locations: [location],
          }; // ! temp order (or is it?)
          updatedFloors.splice(newFloorIndex, 0, updatedFloor); // * create new floor with new location
          // console.log('3️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
          // console.log('3️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
        } else {
          // * 2️⃣ if changed to another existing floor ✅
          // * for BOTH 'only' and 'one of many'
          // * add new location to the other existing floor
          const updatedCurrentFloorLocations = [...prevFloors[currentFloorIndex].locations, location];
          updatedFloors[currentFloorIndex] = {
            ...prevFloors[currentFloorIndex],
            locations: updatedCurrentFloorLocations,
          };
          // console.log('4️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
          // console.log('4️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
          if (isOnlyLocationInInitialFloor) {
            // * 2️⃣-1️⃣ is the only location in the initial floor ✅
            updatedFloors.splice(initialFloorIndex, 1); // * remove initial floor from floors
            // * subtract 1 from order number for floors with initially higher order numbers
            updatedFloors.forEach((floor) => {
              const isFloorOrderHigher = floor.order > initialFloorOrder;
              isFloorOrderHigher && floor.order--;
            });
            // console.log('5️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
            // console.log('5️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
          } else {
            // * 2️⃣-2️⃣ is one of many locations in the initial floor
            const updatedInitialFloorLocations = [...prevFloors[initialFloorIndex].locations];
            updatedInitialFloorLocations.splice(locationIndex, 1); // * remove location from initial floor
            updatedFloors[initialFloorIndex] = {
              ...prevFloors[initialFloorIndex],
              locations: updatedInitialFloorLocations,
            };
            // console.log('6️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
            // console.log('6️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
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
        // console.log('7️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
        // console.log('7️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      }
      // console.log('1️⃣ onEditLocation prevFloors:', JSON.stringify(prevFloors, null, 2));
      // console.log('2️⃣ onEditLocation updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      return updatedFloors;
    });
  };
  const onDragEndFloorButton = (updatedFloorsData: FloorInput[]) => {
    console.log('onDragEndFloorButton updatedFloorsData:', JSON.stringify(updatedFloorsData, null, 2));
    setFloors((prevFloors) => {
      const updatedFloors = updatedFloorsData.map((floor, index) => ({ ...floor, order: index }));
      return updatedFloors;
    });
  };

  // todo: add logic checking if string converted to number form works fine (ex. '34ffj' -> NaN, '34' -> 34)
  const onAddItem = (item: ItemInput) => {
    console.log('onAddItem:');
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = [...prevInfo.items];
      updatedItems.push({ ...item, price: Number(item.price) });
      updatedInfo.items = updatedItems;
      // console.log('1️⃣ onAddItem prevInfo:', JSON.stringify(prevInfo, null, 2));
      // console.log('2️⃣ onAddItem updatedInfo:', JSON.stringify(updatedInfo, null, 2));
      return updatedInfo;
    });
  };

  // * PublicRestroomMainInfo, PlaceMainInfo -> AdditionalInfoContent
  const onDeleteItem = (itemIndex: number) => {
    console.log('onDeleteItem itemIndex:', itemIndex);
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = prevInfo.items.filter((item, index) => index !== itemIndex);
      updatedInfo.items = updatedItems;
      // console.log('1️⃣ onDeleteItem prevInfo:', JSON.stringify(prevInfo, null, 2));
      // console.log('2️⃣ onDeleteItem updatedInfo:', JSON.stringify(updatedInfo, null, 2));
      return updatedInfo;
    });
  };

  // todo: add logic checking if string converted to number form works fine (ex. '34ffj' -> NaN, '34' -> 34)
  const onEditItem = (itemIndex: number, item: ItemInput) => {
    console.log('onEditItem:', itemIndex, JSON.stringify(item, null, 2));
    setPlace((prevInfo) => {
      const updatedInfo = { ...prevInfo };
      const updatedItems = [...prevInfo.items];
      updatedItems[itemIndex] = { ...item, price: Number(item.price) };
      updatedInfo.items = updatedItems;
      // console.log('1️⃣ onEditItem prevInfo:', JSON.stringify(prevInfo, null, 2));
      // console.log('2️⃣ onEditItem updatedInfo:', JSON.stringify(updatedInfo, null, 2));
      return updatedInfo;
    });
  };

  // const onDragEndItemInput = (updatedItems) => {
  //   console.log('onDragEndItemInput:');
  //   setPlace((prevInfo) => {
  //     return { ...prevInfo, items: updatedItems };
  //   });
  // };

  const renderForm = () => {
    console.log('renderForm');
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
            goToNextStep={goToNextStep} // ! naming
          />
        );
      case 1:
        return isPublicRestroom ? (
          <PublicRestroomMainInfo // todo: merge with PlaceMainInfo
            placeName={place.name}
            placeImageUrl={place.imageUrls[0]}
            restrooms={floors[0]?.locations[0].restrooms} // * only pub_res
            showNameErrorMessage={showNameErrorMessage}
            showPlacePhotoErrorMessage={showPlacePhotoErrorMessage} // * only pub_res
            showRestroomsErrorMessage={showRestroomsErrorMessage} // * only pub_res
            onChangePlaceName={onChangePlaceName}
            onBlurPlaceNameField={onBlurPlaceNameField}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onAddPublicRestroom={onAddPublicRestroom} // * only pub_res
            onRemovePublicRestroom={onRemovePublicRestroom} // * only pub_res
            onEditPublicRestroom={onEditPublicRestroom} // * only pub_res
          />
        ) : (
          <PlaceMainInfo
            placeName={place.name}
            placeGeneralCategory={place.generalCategory}
            placeSpecificCategory={place.specificCategory}
            placeImageUrls={place.imageUrls}
            showNameErrorMessage={showNameErrorMessage}
            showCategoryErrorMessage={showCategoryErrorMessage} // * only normal place
            setShowCategoryErrorMessage={setShowCategoryErrorMessage} // !
            onChangePlaceName={onChangePlaceName}
            onBlurPlaceNameField={onBlurPlaceNameField}
            onUpdateCategories={onUpdateCategories} // * only normal place
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput} // * only normal place
          />
        );
      case 2:
        return isPublicRestroom ? (
          <AdditionalInfoContent
            items={place.items}
            onAddItem={onAddItem}
            onDeleteItem={onDeleteItem}
            onEditItem={onEditItem}
          />
        ) : (
          <LocationsInfo
            floors={floors} // * only normal place
            onAddLocation={onAddLocation} // * only normal place
            onDeleteLocation={onDeleteLocation} // * only normal place
            onEditLocation={onEditLocation} // * only normal place
            onDragEndFloorButton={onDragEndFloorButton} // * only normal place
          />
        );
      case 3:
        if (!isPublicRestroom) {
          return (
            <AdditionalInfoContent
              items={place.items}
              onAddItem={onAddItem}
              onDeleteItem={onDeleteItem}
              onEditItem={onEditItem}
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
