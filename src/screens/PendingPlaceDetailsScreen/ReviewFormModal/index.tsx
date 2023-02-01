import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Text } from '@atoms';
import { TwoButtons } from '@molecules';
import { FullscreenModal } from '@organisms';
import CoordinatesInfo from './CoordinatesInfo';
import PlaceInfo from './PlaceInfo';
import FloorsOverview from './FloorsOverview';
import AdditionalInfo from './AdditionalInfo';
import { colors, DEVICE_WIDTH } from '@constants';

import { UPDATE_PLACE } from '@gql';
import { useMutation } from '@apollo/client';

// const HEADER_TITLES = ['Coordinates Info', 'Place Main Info', 'Floors, Locations & Restrooms', 'Additional Info'];
const HEADER_TITLES = ['Place Coordinates', 'Place Main Info', 'Floors Overview', 'Additional Info'];

type PendingPlace = {
  _id: string;
  name: string;
  areaName: string | null;
  generalCategory: string; // ! modify
  specificCategory: string; // ! modify
  coordinates: { latitude: number; longitude: number };
  reviewState: 'pending' | 'reviewed';
  imageUrls: string[];
  images: any[];
  floors: any[];
  items: { name: string; price: number; currencyCode: string; imageUrls: string[] }[]; // ! modify (currencyCode)
};

type ReviewFormModalProps = {
  submittedPlaceInfo: any;
  isVisible: boolean;
  onClose: () => void;
};

const ReviewFormModal = ({ submittedPlaceInfo, isVisible, onClose }: ReviewFormModalProps) => {
  const [updatePlace, { data, error }] = useMutation(UPDATE_PLACE);

  // const [currentStepIndex, setCurrentStepIndex] = useState<number>(2);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const [place, setPlace] = useState<PendingPlace | {}>({});
  // const [place, setPlace] = useState({ ...submittedPlaceInfo, images: [] }); // ! temp
  // console.log('⭐️ ReviewFormModal place:', JSON.stringify(place, null, 2));

  // const submittedPlaceFullName = useMemo(() => submittedPlaceInfo.name, [submittedPlaceInfo]);
  const submittedPlaceFullName = submittedPlaceInfo.name; // * need this state to compare submitted name with our edited name

  const isFirstStep = currentStepIndex === 0;

  useEffect(() => {
    setPlace({ ...submittedPlaceInfo, images: [] });
  }, []);

  const goToPreviousStep = () => {
    setCurrentStepIndex((prevStep) => prevStep - 1);
  };

  const goToNextStep = () => {
    setCurrentStepIndex((prevStep) => prevStep + 1);
  };

  const submitReviewedForm = async () => {
    console.log('🎉 submitReviewedForm called');
    // const formData = { ...place };
    // console.log('🎉 reviewed formData 🎉', JSON.stringify(formData, null, 2));
    console.log('🎉 reviewed formData 🎉', JSON.stringify(place, null, 2));
    try {
      const result = {};
      // const result = await createPlace({ variables: { place: formData } }); // ! temporarily commented out
      // const result = await createPlace({ variables: { place: place } }); // ! temporarily commented out
      console.log('🎉🎉 result', JSON.stringify(result, null, 2));
      console.log('🎉🎉🎉 data', JSON.stringify(data, null, 2));
    } catch (err) {
      console.log('❌❌❌ error', JSON.stringify(error, null, 2));
      console.log('❌❌ error', JSON.stringify(err, null, 2));
    }
  };

  const onPressBack = () => {
    goToPreviousStep();
  };

  const onPressNext = () => {
    goToNextStep();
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
        return <CoordinatesInfo coordinates={place.coordinates} setPlace={setPlace} onPressNext={onPressNext} />;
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
      //   return <PlaceAdditionalInfo items={placeInfo.items} setPlaceInfo={setPlaceInfo} />;
      case 3:
        return <AdditionalInfo items={place.items} setPlace={setPlace} onPressSubmit={onPressSubmit} />;
      default: // do nothing
        // break;
        return <Text>THIS SHOULDNT SHOW</Text>;
    }
  };

  if (Object.keys(place).length === 0) {
    return (
      <Text type={'heading'} style={{ color: 'red' }}>
        FRICK THIS AIN'T GOOD CODE
      </Text>
    );
  }

  return (
    <FullscreenModal
      // headerTitleText={getHeaderTitles()}
      headerTitleText={HEADER_TITLES[currentStepIndex]}
      headerRightButtonIcon={'clear'}
      headerLeftButtonIcon={!isFirstStep ? 'chevron_left' : undefined}
      isVisible={isVisible}
      onPressRightHeaderButton={onClose}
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
