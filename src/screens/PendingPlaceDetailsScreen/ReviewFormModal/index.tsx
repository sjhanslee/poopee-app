import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Text } from '@atoms';
import { FullscreenModal } from '@organisms';
import { AdditionalInfoContent, CoordinatesInfoContent } from '@templates';
import PlaceInfo from './PlaceInfo';
import FloorsOverview from './FloorsOverview';
import { Coordinates, CurrencyCode } from '@types';
import { colors, DEVICE_WIDTH } from '@constants';

import { UPDATE_PLACE } from '@gql';
import { useMutation } from '@apollo/client';

// const HEADER_TITLES = ['Coordinates Info', 'Place Main Info', 'Floors, Locations & Restrooms', 'Additional Info'];
const HEADER_TITLES = ['Place Coordinates', 'Place Main Info', 'Floors Overview', 'Additional Info', 'Thank You!'];

type PendingPlace = {
  // _id: string; // ! delete
  name: string;
  areaName: string | null;
  generalCategory: string; // ! modify
  specificCategory: string; // ! modify
  coordinates: Coordinates;
  reviewState: 'pending' | 'approved' | 'rejected';
  publishState: 'pending' | 'published' | 'unpublished';
  imageUrls: string[];
  floors: any[];
  items: any[];
};

type ReviewFormModalProps = {
  placeId: string;
  submittedPlace: any;
  isVisible: boolean;
  onClose: () => void;
};

const ReviewFormModal = ({ placeId, submittedPlace, isVisible, onClose }: ReviewFormModalProps) => {
  // console.log('ReviewFormModal placeId:', placeId);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [place, setPlace] = useState({ ...submittedPlace });
  const [isSubmitting, setIsSubmitting] = useState(false);
  // console.log('place._id:', placeId);
  // console.log('⭐️ ReviewFormModal place:', JSON.stringify(place, null, 2));

  // const submittedPlaceFullName = useMemo(() => submittedPlace.name, [submittedPlace]);
  const submittedPlaceFullName = submittedPlace.name; // * need this state to compare submitted name with our edited name

  const isFirstStep = currentStepIndex === 0;
  const hasSuccessfullySubmittedForm = currentStepIndex === HEADER_TITLES.length - 1;

  const [updatePlace, { data, error }] = useMutation(UPDATE_PLACE);

  const goToPreviousStep = () => {
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const goToNextStep = () => {
    setCurrentStepIndex((prevStep) => prevStep + 1);
  };

  const submitReviewedForm = async () => {
    console.log('📣 submitReviewedForm called', JSON.stringify(place, null, 2));
    const reviewedPlace = { ...place, reviewState: 'approved', publishState: 'published' };
    console.log('reviewedPlace:', JSON.stringify(reviewedPlace, null, 2));
    try {
      setIsSubmitting(true);
      setTimeout(() => {
        const result = {}; // ! temp
        console.log('🎉🎉 result after 3 seconds', JSON.stringify(result, null, 2));
        setIsSubmitting(false);
        return result;
      }, 3000);
      // const result = await updatePlace({ variables: { updatePlaceId: placeId, place: place } }); // ! temporarily commented out
      // console.log('🎉🎉 result', JSON.stringify(result, null, 2));
      // console.log('data', JSON.stringify(data, null, 2)); // ! logs undefined
    } catch (err) {
      console.log('❌❌❌ error', JSON.stringify(error, null, 2));
      console.log('❌❌ error', JSON.stringify(err, null, 2));
    }
  };

  const onSubmitReviewedForm = async () => {
    const result = await submitReviewedForm();
    console.log('result:', result);
    if (result) {
      goToNextStep(); // * go to 'submitted/thank you' screen
    }
  };

  const onPressBack = () => {
    goToPreviousStep();
  };

  const onPressNext = () => {
    goToNextStep();
  };

  // todo: save info via AsyncStorage
  const onPressClose = () => {
    Alert.alert('Leave form?', 'All info will be lost.', [
      { text: 'Stay', onPress: () => console.log('Stay Pressed'), style: 'cancel' },
      { text: 'Leave', onPress: onClose }, // * close form modal
    ]);
  };

  const onPressSubmit = () => {
    console.log('onPressSubmit:');
    Alert.alert('Submit', 'Are you sure you want to submit?', [
      { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
      { text: 'Yes', onPress: submitReviewedForm },
    ]);
  };

  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return (
          <CoordinatesInfoContent
            initialPlaceCoordinates={place.coordinates}
            setPlace={setPlace}
            goToNextStep={goToNextStep}
            // onPressNext={onPressNext} // ! delete
          />
        );
      case 1:
        return (
          <PlaceInfo
            submittedPlaceFullName={submittedPlaceFullName}
            place={place}
            setPlace={setPlace}
            onPressNext={onPressNext}
          />
        );
      case 2:
        return <FloorsOverview floors={place.floors} setPlace={setPlace} onPressNext={onPressNext} />;
      // case 3:
      //   return <PlaceAdditionalInfo items={place.items} setPlace={setPlace} />;
      case 3:
        return (
          <AdditionalInfoContent
            items={place.items}
            setPlace={setPlace}
            hasBottomButton
            isSubmitting={isSubmitting}
            onPressSubmit={onPressSubmit}
          />
        );
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  // ! delete
  // if (Object.keys(place).length === 0) {
  //   return (
  //     <Text type={'heading'} style={{ color: 'red' }}>
  //       FRICK THIS AIN'T GOOD CODE
  //     </Text>
  //   );
  // }

  return (
    <FullscreenModal
      // headerTitleText={getHeaderTitles()}
      headerTitleText={HEADER_TITLES[currentStepIndex]}
      headerRightButtonIcon={'clear'}
      headerLeftButtonIcon={!isFirstStep || hasSuccessfullySubmittedForm ? 'chevron_left' : undefined}
      isVisible={isVisible}
      onPressRightHeaderButton={onPressClose}
      onPressLeftHeaderButton={onPressBack}
    >
      <View style={styles.progress_bar_wrapper}>
        <View
          style={[styles.progress_bar, { width: ((currentStepIndex + 1) / HEADER_TITLES.length) * DEVICE_WIDTH }]}
        />
      </View>

      {renderCurrentStepScreen()}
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

export default ReviewFormModal;
