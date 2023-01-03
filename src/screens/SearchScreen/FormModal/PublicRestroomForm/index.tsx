import React from 'react';
// import { View } from 'react-native';
import { Text } from '@components';
import CoordinatesInfo from '../PlaceForm/CoordinatesInfo'; // todo: update import route
import PlaceMainInfo from '../PlaceForm/PlaceMainInfo'; // todo: update import route
import PublicRestroomInfo from '../PlaceForm/DELETE_PublicRestroomInfo'; // todo: update import route
import PlaceAdditionalInfo from '../PlaceForm/PlaceAdditionalInfo'; // todo: update import route

import PublicRestroomMainInfo from './PublicRestroomMainInfo';

type PublicRestroomFormProps = {
  currentStepIndex: number;

  placeInfo: any;
  updatePlaceInfo: (name: string, value: any) => void;
  setPlaceInfo: (prevInfo: any) => void;
  showNameErrorMessage: boolean;
  setShowNameErrorMessage: any;
  showPlacePhotoErrorMessage: boolean;
  setShowPlacePhotoErrorMessage: any;
  showRestroomsErrorMessage: boolean;
  setShowRestroomsErrorMessage: any;

  floors: any;
  setFloors: any;
};

const PublicRestroomForm = ({
  currentStepIndex,

  placeInfo,
  updatePlaceInfo,
  setPlaceInfo,
  showNameErrorMessage,
  setShowNameErrorMessage,
  showPlacePhotoErrorMessage,
  setShowPlacePhotoErrorMessage,
  showRestroomsErrorMessage,
  setShowRestroomsErrorMessage,

  floors,
  setFloors,
}: PublicRestroomFormProps) => {
  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return <CoordinatesInfo />;
      case 1:
        return (
          <PublicRestroomMainInfo // change component name to PlaceMainInfo?
            placeInfo={placeInfo}
            updatePlaceInfo={updatePlaceInfo} // ! delete
            setPlaceInfo={setPlaceInfo}
            floors={floors}
            setFloors={setFloors}
            showNameErrorMessage={showNameErrorMessage}
            setShowNameErrorMessage={setShowNameErrorMessage}
            showPlacePhotoErrorMessage={showPlacePhotoErrorMessage}
            setShowPlacePhotoErrorMessage={setShowPlacePhotoErrorMessage}
            showRestroomsErrorMessage={showRestroomsErrorMessage}
            setShowRestroomsErrorMessage={setShowRestroomsErrorMessage}
            // toggleCameraOrLibraryModalVisibility={toggleCameraOrLibraryModalVisibility}
          />
        );
      // case 2:
      //   return <PublicRestroomInfo floors={floors} setFloors={setFloors} showRestroomsErrorMessage={true} />;
      case 2:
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
  // return <View style={{ flex: 1, borderColor: 'green', borderWidth: 5 }}>{renderCurrentStepScreen()}</View>;
};

export default PublicRestroomForm;

// import React, { useState } from 'react';
// import { StyleSheet, View } from 'react-native';
// import { FullscreenModal, Text, TwoButtons } from '@components';
// import CoordinatesInfo from '../PlaceForm/CoordinatesInfo'; // todo: update import route
// import PlaceMainInfo from '../PlaceForm/PlaceMainInfo'; // todo: update import route
// import PublicRestroomInfo from '../PlaceForm/DELETE_PublicRestroomInfo'; // todo: update import route
// import PlaceAdditionalInfo from '../PlaceForm/PlaceAdditionalInfo'; // todo: update import route
// import { colors, DEVICE_WIDTH } from '@constants';

// import { useMutation } from '@apollo/client';
// import { CREATE_PLACE } from '../../../../gql/createPlace';
// import PublicRestroomMainInfo from './PublicRestroomMainInfo';

// const FORM_HEADER_TITLES = ['2Drop Marker', '2Restroom Info', '2Additional Info'];

// type PublicRestroomFormModalProps = {
//   isVisible: boolean;
//   onClose: () => void; // ! naming?
// };

// const PublicRestroomFormModal = ({ isVisible, onClose }: PublicRestroomFormModalProps) => {
//   const [createPlace, { data, error }] = useMutation(CREATE_PLACE);

//   const [currentStepIndex, setCurrentStepIndex] = useState(0);
//   const [placeInfo, setPlaceInfo] = useState({
//     name: 'Washington Square Park Public Restroom',
//     generalCategory: 'public',
//     specificCategory: 'public_restroom',
//     coordinates: {
//       latitude: 0.0,
//       longitude: 0.0,
//     },
//     images: [],
//     // costStatus: null, // 'free' | 'paid' | null; // todo: delete
//     items: [],
//   });
//   const [floors, setFloors] = useState<any>([
//     { floorCode: 'single_floor', order: 1, locations: [{ id: 1, description: '', images: [], restrooms: [] }] },
//   ]);
//   const [showPlaceNameErrorMessage, setShowPlaceNameErrorMessage] = useState(false);
//   const [showPlacePhotoErrorMessage, setShowPlacePhotoErrorMessage] = useState(false);
//   const [showRestroomsErrorMessage, setShowRestroomsErrorMessage] = useState(false);

//   const isLastStep = currentStepIndex === FORM_HEADER_TITLES.length - 1;

//   // console.log('⭐️ PublicRestroomFormModal placeInfo:', JSON.stringify(placeInfo, null, 2));
//   console.log('⭐️ PublicRestroomFormModal floors:', floors.length, JSON.stringify(floors, null, 2));

//   const isButtonDisabled = () => {
//     switch (currentStepIndex) {
//       case 0:
//         return false; // ! temp
//       case 1:
//         return !(placeInfo.name && placeInfo.images.length && floors[0].locations[0].restrooms.length);
//       case 2:
//         return;
//       default: // do nothing
//         break;
//     }
//   };

//   const goToPreviousStep = () => {
//     setCurrentStepIndex((prevStep) => prevStep - 1);
//   };

//   const goToNextStep = () => {
//     setCurrentStepIndex((prevStep) => prevStep + 1);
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

//   const onPressLeftButton = () => {
//     goToPreviousStep();
//   };

//   const onPressRightButton = () => {
//     // updateFormInfo(); // ! only need this if I decide to replace some states with refs later on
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
//       goToNextStep();
//     }
//   };

//   const onPressRightButtonDisabled = () => {
//     switch (currentStepIndex) {
//       case 0: // todo
//         return;
//       case 1:
//         if (!placeInfo.name) setShowPlaceNameErrorMessage(true);
//         if (!placeInfo.images.length) setShowPlacePhotoErrorMessage(true);
//         if (!floors[0].locations[0].restrooms.length) setShowRestroomsErrorMessage(true);
//         return;
//       case 2:
//         return;
//       default: // do nothing
//         return;
//     }
//   };

//   const renderCurrentStepScreen = () => {
//     switch (currentStepIndex) {
//       case 0:
//         return <CoordinatesInfo />;
//       case 1:
//         return (
//           <PublicRestroomMainInfo // change component name to PlaceMainInfo?
//             placeInfo={placeInfo}
//             updatePlaceInfo={updatePlaceInfo} // ! delete
//             setPlaceInfo={setPlaceInfo}
//             floors={floors}
//             setFloors={setFloors}
//             showNameErrorMessage={showPlaceNameErrorMessage}
//             setShowNameErrorMessage={setShowPlaceNameErrorMessage}
//             showPlacePhotoErrorMessage={showPlacePhotoErrorMessage}
//             setShowPlacePhotoErrorMessage={setShowPlacePhotoErrorMessage}
//             showRestroomsErrorMessage={showRestroomsErrorMessage}
//             setShowRestroomsErrorMessage={setShowRestroomsErrorMessage}
//             // toggleCameraOrLibraryModalVisibility={toggleCameraOrLibraryModalVisibility}
//           />
//         );
//       // case 2:
//       //   return <PublicRestroomInfo floors={floors} setFloors={setFloors} showRestroomsErrorMessage={true} />;
//       case 2:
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
//         rightButtonText={isLastStep ? 'Submit' : 'Next'}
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

// export default PublicRestroomFormModal;
