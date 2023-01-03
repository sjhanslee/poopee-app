import React from 'react';
// import { View } from 'react-native';
import { Text } from '@components';
import CoordinatesInfo from './CoordinatesInfo';
import PlaceMainInfo from './PlaceMainInfo';
import LocationsInfo from './LocationsInfo';
import PlaceAdditionalInfo from './PlaceAdditionalInfo';

interface PlaceFormProps {
  currentStepIndex: number;

  placeInfo: any;
  updatePlaceInfo: (name: string, value: any) => void;
  setPlaceInfo: (prevInfo: any) => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showCategoryErrorMessage: boolean;
  setShowCategoryErrorMessage: any;

  floors: any;
  setFloors: any;
}

const PlaceForm = ({
  currentStepIndex,

  placeInfo,
  updatePlaceInfo,
  setPlaceInfo,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showCategoryErrorMessage,
  setShowCategoryErrorMessage,

  floors,
  setFloors,
}: PlaceFormProps) => {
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
            showNameErrorMessage={showNameErrorMessage}
            setShowNameErrorMessage={setShowNameErrorMessage}
            showCategoryErrorMessage={showCategoryErrorMessage}
            setShowCategoryErrorMessage={setShowCategoryErrorMessage}
            // toggleCameraOrLibraryModalVisibility={toggleCameraOrLibraryModalVisibility}
          />
        );
      case 2:
        return <LocationsInfo floors={floors} setFloors={setFloors} />;
      case 3:
        return (
          <PlaceAdditionalInfo
            // currentCostStatus={placeInfo.costStatus}
            items={placeInfo.items}
            setPlaceInfo={setPlaceInfo}
          />
        );
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  return renderCurrentStepScreen();
  // return <View style={{ flex: 1, borderColor: 'red', borderWidth: 5 }}>{renderCurrentStepScreen()}</View>;
};

export default PlaceForm;

// import React, { useState } from 'react';
// import { StyleSheet, View } from 'react-native';
// import { FullscreenModal, Text, TwoButtons } from '@components';
// import CoordinatesInfo from './CoordinatesInfo';
// import PlaceMainInfo from './PlaceMainInfo';
// import LocationsInfo from './LocationsInfo';
// import PlaceAdditionalInfo from './PlaceAdditionalInfo';
// import { colors, DEVICE_WIDTH } from '@constants';

// import { useMutation } from '@apollo/client';
// import { CREATE_PLACE } from '../../../../gql/createPlace'; // todo: fix import route
// // import { CREATE_PLACE } from '';

// /*
//   todo (LATER): use Formik and Yup to handle form
//   todo (stretch): find a way to animate transition from one screen (unmount) to another (mount)
//   todo (android): TwoButtons shows when keyboard is up -> fix this
//   todo (LATER): when user presses on 'X' on top right, if there are provided info so far, show modal asking 'are you sure? you'll lose all your progress'
//   todo (LATER): modify place categories -> OverlayModal

//   * IMAGES
//   // todo (DONE): add 'place photos', 'location photo', 'restroom photos' using camera library
//   // todo (DONE): make location image required -> add error message
//   // todo (DONE): test adding multiple photos at once using new iPhone
//   todo (LATER): add option to add tags to images

//   * PREPARE FOR THIS MEETING (12/20)
//   // todo (DONE): add items
//   todo (LATER): handle situations where users change place type (public_restroom, single_floor_place, multi_floor_place) and then press NEXT at PlaceMainInfo (with previously added info) -> preserve added info actually
//     ㄴ stick to using same flow for all three types for simplicity (for now)
//   todo (LATER): show different second screen for public restrooms
//     ㄴ stick to using same flow for all three types for simplicity (for now)
//   todo: get rid of hasMultipleFloors, and just add buttons like 'N/A' or 'Single Floor' to floor name adding part
//   todo: change floor name adding part to buttons + text input
//   todo: create separate public restroom form modal

//   * PREPARE FOR NEXT MEETING (12/22)
//   todo: need to add permissions stuff
//   todo: floor order prop

//   * DO THIS THE WEEKEND
//   todo: add coordinates -> install google maps library
//   todo: SubmissionsReviewScreen

//   todo (LATER): show loading animation during submission
//   todo (LATER): show diff UI for restroom with added fixtures info/image/etc. in LocationInfo
// */

// const FORM_HEADER_TITLES = ['1Drop Marker', '1Place Info', '1Locations Info', '1Additional Info'];

// interface FormModalProps {
//   isVisible: boolean;
//   onClose: () => void; // ! naming?
// }

// const FormModal = ({ isVisible, onClose }: FormModalProps) => {
//   const [createPlace, { data, error }] = useMutation(CREATE_PLACE);

//   const [currentStepIndex, setCurrentStepIndex] = useState(0);
//   // const [costStatus, setCostStatus] = useState(false); // 'free' | 'paid' | null
//   const [placeInfo, setPlaceInfo] = useState({
//     name: 'Macys Herald Square', // Macys Herald Square
//     generalCategory: 'shopping', // shopping
//     specificCategory: 'department_store', // department_store
//     coordinates: {
//       latitude: 0.0,
//       longitude: 0.0,
//     },
//     images: [
//       // { uri: '', type: '', name: '' }
//     ],
//     // costStatus: null, // 'free' | 'paid' | null; // todo: delete
//     items: [
//       // {
//       //   name: 'initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go initial item blah haha yeah bro lets go',
//       //   price: 15.01,
//       //   currencyCode: 'USD', // 'USD', 'KRW'
//       //   images: [
//       //     {
//       //       uri: 'https://via.placeholder.com/130/ffd600/?text=1',
//       //       type: 'temp type 1',
//       //       name: 'temp name 1',
//       //     },
//       //   ], // only one image
//       // },
//     ],
//   });
//   const [floors, setFloors] = useState<any>([
//     // {
//     //   floorCode: 'floor_1',
//     //   order: 1,
//     //   locations: [
//     //     {
//     //       id: 1,
//     //       // id: Math.random().toString(),
//     //       description: 'AAA',
//     //       images: [
//     //         // { uri: 'https://via.placeholder.com/130/ff0000/?text=1', type: 'temp type', name: 'temp name' }
//     //       ],
//     //       restrooms: [
//     //         {
//     //           gender: 'male',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 1, hasTroughUrinal: true },
//     //           toilet: { standardCount: 1, accessibleCount: 1 },
//     //         },
//     //         {
//     //           gender: 'male',
//     //           type: 'private',
//     //           roomCount: 3,
//     //           images: [],
//     //           urinal: { hasStandardUrinal: true, hasTroughUrinal: true },
//     //           toilet: { hasStandardToilet: true, hasAccessibleToilet: true },
//     //         },
//     //         {
//     //           gender: 'female',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 2, hasTroughUrinal: true },
//     //           toilet: { standardCount: 2, accessibleCount: 2 },
//     //         },
//     //       ],
//     //     },
//     //     {
//     //       id: 2,
//     //       // id: Math.random().toString(),
//     //       description: 'BBB',
//     //       images: [{ uri: 'https://via.placeholder.com/130/ff0000/?text=2', type: 'temp type', name: 'temp name' }],
//     //       restrooms: [
//     //         {
//     //           gender: 'male',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 3, hasTroughUrinal: false },
//     //           toilet: { standardCount: 3, accessibleCount: 3 },
//     //         },
//     //       ],
//     //     },
//     //   ],
//     // },
//     // {
//     //   floorCode: 'floor_2',
//     //   order: 2,
//     //   locations: [
//     //     {
//     //       id: 3,
//     //       // id: Math.random().toString(),
//     //       description: 'AAA',
//     //       images: [{ uri: 'https://via.placeholder.com/130/ff0000/?text=3', type: 'temp type', name: 'temp name' }],
//     //       restrooms: [
//     //         {
//     //           gender: 'male',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 4, hasTroughUrinal: false },
//     //           toilet: { standardCount: 4, accessibleCount: 4 },
//     //         },
//     //         {
//     //           gender: 'unisex',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 5, hasTroughUrinal: false },
//     //           toilet: { standardCount: 5, accessibleCount: 5 },
//     //         },
//     //       ],
//     //     },
//     //     {
//     //       id: 4,
//     //       // id: Math.random().toString(),
//     //       description: 'BBB',
//     //       images: [{ uri: 'https://via.placeholder.com/130/ff0000/?text=4', type: 'temp type', name: 'temp name' }],
//     //       restrooms: [
//     //         {
//     //           gender: 'male',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 6, hasTroughUrinal: false },
//     //           toilet: { standardCount: 6, accessibleCount: 6 },
//     //         },
//     //         {
//     //           gender: 'female',
//     //           type: 'shared',
//     //           images: [],
//     //           urinal: { standardCount: 7, hasTroughUrinal: false },
//     //           toilet: { standardCount: 7, accessibleCount: 7 },
//     //         },
//     //       ],
//     //     },
//     //   ],
//     // },
//   ]);
//   const [showPlaceNameErrorMessage, setShowPlaceNameErrorMessage] = useState(false);
//   const [showPlaceCategoryErrorMessage, setShowPlaceCategoryErrorMessage] = useState(false);

//   // const isPublicRestroom = placeInfo.specificCategory === 'public_restroom';

//   // console.log('⭐️FormModal placeInfo:', JSON.stringify(placeInfo, null, 2));
//   console.log('⭐️FormModal floors:', floors.length, JSON.stringify(floors, null, 2));

//   const isButtonDisabled = () => {
//     switch (currentStepIndex) {
//       case 0:
//         return false; // ! temp
//       case 1:
//         return !(placeInfo.name && placeInfo.generalCategory);
//       case 2:
//         return !floors.length;
//       case 3:
//         return;
//       default: // do nothing
//         break;
//     }
//   };

//   const updatePlaceInfo = (name: string, value: any) => {
//     setPlaceInfo((prevPlaceInfo) => ({ ...prevPlaceInfo, [name]: value }));
//   };

//   const submitForm = async (formInfo) => {
//     console.log('🎉 submitForm');
//     try {
//       const result = {};
//       // const result = await createPlace({ variables: { place: formInfo } }); // ! temporarily commented out
//       console.log('🎉🎉 result', JSON.stringify(result, null, 2));
//       // console.log('🎉🎉🎉 data', JSON.stringify(data, null, 2));
//     } catch (err) {
//       // console.log('❌❌❌ error', JSON.stringify(error, null, 2));
//       console.log('❌❌ error', JSON.stringify(err, null, 2));
//     }
//   };

//   // ! updateFormInfo -> only need this if I decide to replace some states with refs later on
//   // // todo: handle situations where users change place type (public_restroom, single_floor_place, multi_floor_place) and then press NEXT at PlaceMainInfo (with previously added info)
//   // const updateFormInfo = () => {
//   //   switch (currentStepIndex) {
//   //     case 0:
//   //       break;
//   //     case 1: // * PlaceMainInfo
//   //       if (isPublicRestroom && !floors.length) {
//   //         setFloors([
//   //           {
//   //             floorCode: 'single_floor_PUB_RES', // ! temp name
//   //             order: 1,
//   //             locations: [
//   //               {
//   //                 id: 1, // crypto.randomUUID()
//   //                 description: 'single_location_PUB_RES', // ! temp name
//   //                 images: [],
//   //                 restrooms: [],
//   //               },
//   //             ],
//   //           },
//   //         ]);
//   //       } else {
//   //         if (hasMultipleFloors) {
//   //           //
//   //         } else {
//   //           setFloors([
//   //             {
//   //               floorCode: 'single_floor_PLACE', // ! temp name
//   //               order: 1,
//   //               locations: [],
//   //             },
//   //           ]);
//   //         }
//   //       }
//   //       break;
//   //     case 2: // * LocationsInfo
//   //       // console.log('1');
//   //       break;
//   //     default: // do nothing
//   //       break;
//   //   }
//   // };

//   const onPressLeftButton = () => {
//     setCurrentStepIndex((prevStep) => prevStep - 1);
//   };

//   const onPressRightButton = () => {
//     // updateFormInfo(); // ! only need this if I decide to replace some states with refs later on
//     const isLastStep = currentStepIndex === FORM_HEADER_TITLES.length - 1;
//     // * if on last step, submit form
//     if (isLastStep) {
//       const formData = { ...placeInfo, floors };
//       console.log('🎉🎉🎉SUBMIT🎉🎉🎉', JSON.stringify(formData, null, 2));
//       // const placeInput = {
//       //   name: 'New test place',
//       //   generalCategory: 'shopping',
//       //   specificCategory: 'shopping_mall',
//       //   coordinates: {
//       //     latitude: 43.44545,
//       //     longitude: 58.84895,
//       //   },
//       //   images: [],
//       //   items: [],
//       //   floors: [
//       //     {
//       //       floorCode: 'floor_1',
//       //       order: 1,
//       //       locations: [
//       //         {
//       //           description: 'new description',
//       //           images: [],
//       //           restrooms: [
//       //             {
//       //               gender: 'male',
//       //               type: 'shared',
//       //               images: [],
//       //               toilet: {
//       //                 standardCount: 1,
//       //                 accessibleCount: 2,
//       //               },
//       //               urinal: {
//       //                 standardCount: 3,
//       //                 hasTroughUrinal: true,
//       //               },
//       //             },
//       //           ],
//       //         },
//       //       ],
//       //     },
//       //   ],
//       // };
//       submitForm(formData); // submitForm(placeInput);
//     }
//     // * else, proceed to next step
//     else {
//       setCurrentStepIndex((prevStep) => prevStep + 1);
//     }
//   };

//   const onPressRightButtonDisabled = () => {
//     switch (currentStepIndex) {
//       case 0: // todo
//         return;
//       case 1:
//         if (!placeInfo.name) setShowPlaceNameErrorMessage(true);
//         if (!placeInfo.generalCategory) setShowPlaceCategoryErrorMessage(true);
//         return;
//       case 2:
//         return;
//       case 3:
//         return;
//       default: // do nothing
//         return;
//     }
//   };

//   // const getHeaderTitles = () => {
//   //   switch (currentStepIndex) {
//   //     case 0:
//   //       return 'Drop Marker';
//   //     case 1:
//   //       return 'Place Info';
//   //     case 2:
//   //       return isPublicRestroom ? 'Restroom Info' : 'Locations Info';
//   //     case 3:
//   //       return 'Additional Info';
//   //     default: // do nothing
//   //       return 'THIS SHOULDNT SHOW EITHER';
//   //   }
//   // };

//   const renderCurrentStepScreen = () => {
//     switch (currentStepIndex) {
//       case 0:
//         return <CoordinatesInfo />;
//       case 1:
//         return (
//           <PlaceMainInfo // change component name to PlaceMainInfo?
//             placeInfo={placeInfo}
//             updatePlaceInfo={updatePlaceInfo} // ! delete
//             setPlaceInfo={setPlaceInfo}
//             showNameErrorMessage={showPlaceNameErrorMessage}
//             setShowNameErrorMessage={setShowPlaceNameErrorMessage}
//             showCategoryErrorMessage={showPlaceCategoryErrorMessage}
//             setShowCategoryErrorMessage={setShowPlaceCategoryErrorMessage}
//             // toggleCameraOrLibraryModalVisibility={toggleCameraOrLibraryModalVisibility}
//           />
//         );
//       case 2:
//         return <LocationsInfo floors={floors} setFloors={setFloors} />;
//       case 3:
//         return (
//           <PlaceAdditionalInfo
//             // currentCostStatus={placeInfo.costStatus}
//             items={placeInfo.items}
//             setPlaceInfo={setPlaceInfo}
//           />
//         );
//       default: // do nothing
//         // break;
//         return <Text>THIS SHOULDNT SHOW</Text>;
//     }
//   };

//   return (
//     <FullscreenModal
//       // headerTitleText={getHeaderTitles()}
//       headerTitleText={FORM_HEADER_TITLES[currentStepIndex]}
//       headerRightButtonIcon={'clear'}
//       isVisible={isVisible}
//       onPressRightHeaderButton={onClose}
//     >
//       <View style={styles.progress_bar_wrapper}>
//         <View
//           style={[styles.progress_bar, { width: ((currentStepIndex + 1) / FORM_HEADER_TITLES.length) * DEVICE_WIDTH }]}
//         />
//       </View>

//       {renderCurrentStepScreen()}

//       <TwoButtons
//         leftButtonText={'Back'}
//         rightButtonText={currentStepIndex === FORM_HEADER_TITLES.length - 1 ? 'Submit' : 'Next'}
//         isLeftButtonHidden={currentStepIndex === 0}
//         isRightButtonDisabled={isButtonDisabled()}
//         onPressLeftButton={onPressLeftButton}
//         onPressRightButton={isButtonDisabled() ? onPressRightButtonDisabled : onPressRightButton}
//       />
//     </FullscreenModal>
//   );
// };

// const styles = StyleSheet.create({
//   progress_bar_wrapper: {},
//   progress_bar: {
//     height: 4,
//     backgroundColor: colors.BLUE,
//   },
// });

// export default FormModal;
