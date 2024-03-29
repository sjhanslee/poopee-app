import React, { useState } from 'react';
import { ActivityIndicator, Alert, Modal, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Text } from '@atoms';
import { FullscreenModal } from '@organisms';
import { AdditionalInfoContent, CoordinatesInfoContent, LoadingModal } from '@templates';
import PlaceInfo from './PlaceInfo';
import FloorsOverview from './FloorsOverview';
import {
  AccessMethod,
  Coordinates,
  CurrencyCode,
  DayNumber,
  FloorInput,
  ItemInput,
  LocationInput,
  Menu,
  OpeningHours,
  PaymentOption,
  PublishState,
  ReviewState,
} from '@types';
import { colors, DEVICE_WIDTH, isProduction } from '@constants';
import { useTranslation } from '@hooks';

import { UPDATE_PLACE } from '@gql';
import { useMutation } from '@apollo/client';

// todo: add translations to Alerts and HEADER_TITLES

// const HEADER_TITLES = ['Coordinates Info', 'Place Main Info', 'Floors, Locations & Restrooms', 'Additional Info'];
// const HEADER_TITLES = ['Place Coordinates', 'Place Main Info', 'Floors Overview', 'Additional Info'];
const HEADER_TITLES = ['place_coordinates', 'place_main_info', 'floors_overview', 'additional_info'];
// const HEADER_TITLES = ['Place Coordinates', 'Place Main Info', 'Floors Overview', 'Additional Info', 'Thank You!'];

interface PendingPlaceInput {
  name: string;
  areaName: string | null;
  generalCategory: string; // ! modify
  specificCategory: string | null; // ! modify
  reviewState: ReviewState;
  publishState: PublishState;
  coordinates: Coordinates;
  imageUrls: string[];
  floors: FloorInput[];
  openingHours: OpeningHours;
  isFree: boolean;
  menu: Menu;
  items: ItemInput[];
  paymentOption: PaymentOption;
  accessMethods: AccessMethod[];
}

interface ReviewFormModalProps {
  placeId: string;
  submittedPlace: PendingPlaceInput;
  isVisible: boolean;
  onClose: () => void;
}

// let UPDATE_PLACE_START_TIME: Date; // ! only used for logging time taken to fetch data

const ReviewFormModal = ({ placeId, submittedPlace, isVisible, onClose }: ReviewFormModalProps) => {
  // console.log('ReviewFormModal submittedPlace:', JSON.stringify(submittedPlace, null, 2));
  const navigation = useNavigation();
  const [updatePlace, { loading, error, data }] = useMutation(UPDATE_PLACE, {
    onCompleted: () => {
      // console.log('⭐️✅⭐️✅ UPDATE_PLACE onCompleted ⭐️✅⭐️✅');
      // const UPDATE_PLACE_END_TIME = new Date();
      // const UPDATE_PLACE_SECONDS = (UPDATE_PLACE_END_TIME.getTime() - UPDATE_PLACE_START_TIME.getTime()) / 1000;
      // console.log('UPDATE_PLACE *********', UPDATE_PLACE_SECONDS, 'SECONDS *********');
      // setIsSubmitted(true);
      // todo: fix text ("The submission has been approved") for 'Save' action
      // console.log('data:', JSON.stringify(data, null, 2));

      if (submittedPlace.reviewState === 'approved' && submittedPlace.publishState === 'published') {
        Alert.alert('Sweet!', 'The place has been updated.', [
          {
            text: 'Close',
            onPress: () => {
              onClose(); // * close review form modal
              // navigation.goBack(); // * go back from PendingPlaceDetailsScreen to AdminScreen
            },
          },
        ]);
      } else if (data.updatePlace.reviewState === 'approved' && data.updatePlace.publishState === 'published') {
        Alert.alert('Thank you!', 'The submission has been approved.', [
          {
            text: 'Close',
            onPress: () => {
              onClose(); // * close review form modal
              navigation.goBack(); // * go back from PendingPlaceDetailsScreen to AdminScreen
            },
          },
        ]);
      } else {
        Alert.alert('Your changes have been saved', 'You can come back to this submission later', [
          {
            text: 'Close',
            onPress: () => {
              onClose(); // * close review form modal
              // navigation.goBack(); // * go back from PendingPlaceDetailsScreen to AdminScreen
            },
          },
        ]);
      }
    },
    onError: () => {
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `ReviewFormModal onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  const { t } = useTranslation();

  // const [loading, setLoading] = useState(false); // ! delete

  // console.log('ReviewFormModal placeId:', placeId);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [place, setPlace] = useState<PendingPlaceInput>({ ...submittedPlace });
  const [isSubmitting, setIsSubmitting] = useState(false);
  // console.log('place._id:', placeId);
  // console.log('⭐️ ReviewFormModal place:', JSON.stringify(place, null, 2));

  // const submittedPlaceFullName = useMemo(() => submittedPlace.name, [submittedPlace]); // ! delete
  // const submittedPlaceFullName = submittedPlace.name; // ! delete // * need this state to compare submitted name with our edited name

  const isFirstStep = currentStepIndex === 0;
  const hasSuccessfullySubmittedForm = currentStepIndex === HEADER_TITLES.length - 1;

  const goToPreviousStep = () => setCurrentStepIndex((prevStep) => prevStep - 1);
  const onPressBack = () => goToPreviousStep();
  const goToNextStep = () => setCurrentStepIndex((prevStep) => prevStep + 1);
  const onPressNext = () => goToNextStep();

  const saveReviewedForm = async () => {
    // console.log('📣 saveReviewedForm:');
    try {
      // UPDATE_PLACE_START_TIME = new Date();
      const result = await updatePlace({ variables: { updatePlaceId: placeId, place: place } }); // ! temporarily commented out
      // console.log('🎉 saveReviewedForm result', JSON.stringify(result, null, 2));
    } catch (err) {
      // console.log('❌ saveReviewedForm error', err);
    }
  };

  const submitReviewedForm = async () => {
    // console.log('📣 submitReviewedForm called', JSON.stringify(place, null, 2));
    const reviewedPlace = { ...place, reviewState: 'approved', publishState: 'published' };
    // console.log('reviewedPlace:', JSON.stringify(reviewedPlace, null, 2));
    try {
      // UPDATE_PLACE_START_TIME = new Date();
      const result = await updatePlace({ variables: { updatePlaceId: placeId, place: reviewedPlace } }); // ! temporarily commented out
      // console.log('🎉 submitReviewedForm result', JSON.stringify(result, null, 2));
    } catch (err) {
      // console.log('❌ submitReviewedForm error', err);
    }
  };

  // const onSubmitReviewedForm = async () => {
  //   const result = await submitReviewedForm();
  //   console.log('result:', result);
  //   if (result) {
  //     goToNextStep(); // * go to 'submitted/thank you' screen
  //   }
  // };

  // todo: save info via AsyncStorage
  const onPressClose = () => {
    Alert.alert(
      t('add_place_form_review.close_button_alert_title'),
      t('add_place_form_review.close_button_alert_subtitle'),
      [
        {
          text: t('common.save'),
          onPress: () => {
            saveReviewedForm();
            // onClose();
          },
        }, // * close form modal
        { text: t('add_place_form_review.discard'), onPress: onClose }, // * close form modal
        { text: t('common.cancel'), style: 'cancel' },
        // { text: t('add_place_form.leave'), onPress: onClose }, // * close form modal
      ],
    );
  };

  const onPressSave = () => {
    // console.log('onPressSave:');
    Alert.alert('Save', 'Are you sure you want to save?', [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.save'), onPress: saveReviewedForm },
    ]);
  };

  const onPressSubmit = () => {
    // console.log('onPressSubmit:');
    Alert.alert('Submit', 'Are you sure you want to submit?', [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.submit'), onPress: submitReviewedForm },
    ]);
  };

  // * CoordinatesInfoContent
  const onUpdatePlaceCoordinates = (coordinates: Coordinates) => {
    // console.log('ReviewFormModal onUpdatePlaceCoordinates:', JSON.stringify(coordinates, null, 2));
    setPlace((prevInfo) => ({ ...prevInfo, coordinates }));
  };

  // * PlaceInfo
  const onChangePlaceName = (type: 'name' | 'areaName', text: string) => {
    // console.log('onChangePlaceName:', type, text);
    setPlace((prevInfo) => ({ ...prevInfo, [type]: text }));
  };

  const onUpdateCategories = (generalCategory: string, specificCategory: string | null) => {
    // console.log('onUpdateCategories:', generalCategory, specificCategory);
    setPlace((prevInfo) => ({ ...prevInfo, generalCategory, specificCategory }));
    // showCategoryErrorMessage && setShowCategoryErrorMessage(false); // ! delete
  };

  const onAddImages = (imageUrls: string[]) => {
    // console.log('onAddImages:', JSON.stringify(imageUrls, null, 2));
    setPlace((prevInfo) => ({ ...prevInfo, imageUrls: [...prevInfo.imageUrls, ...imageUrls] }));
    // showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };
  const onDeleteImage = (selectedImageUrl: string) => {
    // console.log('onDeleteImage:', selectedImageUrl);
    setPlace((prevInfo) => {
      return { ...prevInfo, imageUrls: prevInfo.imageUrls.filter((imageUrl) => imageUrl !== selectedImageUrl) };
    });
  };

  // (fixed setState ✅)
  const onReplaceImage = (prevImageUrl: string, newImageUrl: string) => {
    // console.log('onReplaceImage: FROM', prevImageUrl); // 문제없음
    // console.log('onReplaceImage:   TO', newImageUrl); // 문제없음
    setPlace((prevInfo) => {
      // const updatedInfo = { ...prevInfo };
      // const index = prevInfo.imageUrls.indexOf(prevImageUrl);
      // console.log('onReplaceImage index:', index); // 문제없음
      // console.log('onReplaceImage updatedInfo.imageUrls[index]: BEFORE', updatedInfo.imageUrls[index]);
      // updatedInfo.imageUrls[index] = newImageUrl; // TODO: find out why this isn't changing the state (updatedInfo.imageUrls[index] = newImageUrl)
      // console.log('onReplaceImage updatedInfo.imageUrls[index]:  AFTER', updatedInfo.imageUrls[index]);
      // return updatedInfo;
      // * will stick with this solution for now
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

  const onToggleFreeState = () => {
    setPlace((prevInfo) => {
      return { ...prevInfo, isFree: !prevInfo.isFree };
    });
  };

  const onToggleTaxState = () => {
    if (place.paymentOption.requiresTax === null) {
      setPlace((prevInfo) => {
        return {
          ...prevInfo,
          paymentOption: { ...prevInfo.paymentOption, requiresTax: true },
        };
      });
    }
    setPlace((prevInfo) => {
      return {
        ...prevInfo,
        paymentOption: { ...prevInfo.paymentOption, requiresTax: !prevInfo.paymentOption.requiresTax },
      };
    });
  };

  const onToggleCashOnlyState = () => {
    setPlace((prevInfo) => {
      return {
        ...prevInfo,
        paymentOption: { ...prevInfo.paymentOption, isCashOnly: !prevInfo.paymentOption.isCashOnly },
      };
    });
  };

  const onAddMenuImages = (imageUrls: string[]) => {
    // console.log('onAddMenuImages:', JSON.stringify(imageUrls, null, 2));
    setPlace((prevInfo) => ({
      ...prevInfo,
      menu: { ...prevInfo.menu, imageUrls: [...prevInfo.menu.imageUrls, ...imageUrls] },
    }));
    // showPlacePhotoErrorMessage && setShowPlacePhotoErrorMessage(false);
  };
  const onDeleteMenuImage = (selectedImageUrl: string) => {
    // console.log('onDeleteMenuImage:', selectedImageUrl);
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
    // console.log('onReplaceImage: FROM', prevImageUrl); // 문제없음
    // console.log('onReplaceImage:   TO', newImageUrl); // 문제없음
    setPlace((prevInfo) => {
      // const updatedInfo = { ...prevInfo };
      // const index = prevInfo.imageUrls.indexOf(prevImageUrl);
      // console.log('onReplaceImage index:', index); // 문제없음
      // console.log('onReplaceImage updatedInfo.imageUrls[index]: BEFORE', updatedInfo.imageUrls[index]);
      // updatedInfo.imageUrls[index] = newImageUrl; // TODO: find out why this isn't changing the state (updatedInfo.imageUrls[index] = newImageUrl)
      // console.log('onReplaceImage updatedInfo.imageUrls[index]:  AFTER', updatedInfo.imageUrls[index]);
      // return updatedInfo;
      // * will stick with this solution for now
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

  // * FloorsOverview
  const onAddFloor = (floorCode: string, locations: LocationInput[], floorMapImageUrl?: { x: number; y: number }) => {
    const newFloor = { floorCode, order: place.floors.length, floorMap: { imageUrl: floorMapImageUrl }, locations };
    setPlace((prevInfo) => {
      const updatedFloors = [...prevInfo.floors, newFloor];
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onDeleteFloor = (floorCode: string) => {
    setPlace((prevInfo) => {
      const updatedFloors = prevInfo.floors
        .filter((floor) => floor.floorCode !== floorCode)
        .map((floor, index) => ({ ...floor, order: index }));
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onEditFloor = (floorIndex: number, locations: LocationInput[], floorMapImageUrl?: { x: number; y: number }) => {
    // console.log('ReviewFormModal onEditFloor:', JSON.stringify(floorMapImageUrl, null, 2));
    setPlace((prevInfo) => {
      const updatedFloors = [...prevInfo.floors];
      const updatedFloor = { ...prevInfo.floors[floorIndex], floorMap: { imageUrl: floorMapImageUrl }, locations };
      updatedFloors[floorIndex] = updatedFloor;
      // console.log('✅ ReviewFormModal onEditFloor updatedFloors:', JSON.stringify(updatedFloors, null, 2));
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onEditFloorCode = (floorIndex: number, updatedFloorCode: string) => {
    setPlace((prevInfo) => {
      const updatedFloors = [...prevInfo.floors];
      const updatedFloor = { ...prevInfo.floors[floorIndex], floorCode: updatedFloorCode };
      updatedFloors[floorIndex] = updatedFloor;
      return { ...prevInfo, floors: updatedFloors };
    });
  };

  const onDragEndFloorItem = (updatedFloorsData: FloorInput[]) => {
    setPlace((prevInfo) => {
      const updatedFloors = updatedFloorsData.map((floor, index, array) => {
        return { ...floor, order: index };
      });
      return { ...prevInfo, floors: updatedFloors };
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
          updatedWeeklyOpeningHours[dayNum].timeRanges !== null &&
          updatedWeeklyOpeningHours[dayNum].timeRanges.length > 0 // so that if it's previously closed (timeRanges: []), it changes to [{ openTime: '00:00', closeTime: '24:00' }] instead of null
            ? null
            : [{ openTime: '00:00', closeTime: '24:00' }],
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
        timeRanges:
          updatedWeeklyOpeningHours[dayNum].timeRanges !== null &&
          !(
            updatedWeeklyOpeningHours[dayNum]?.timeRanges[0]?.openTime === '00:00' &&
            updatedWeeklyOpeningHours[dayNum]?.timeRanges[0]?.closeTime === '24:00'
          )
            ? null
            : [],
      };
      updatedWeeklyOpeningHours[dayNum] = updatedDay;
      updatedOpeningHours.days = updatedWeeklyOpeningHours;
      // console.log('updatedOpeningHours:', JSON.stringify(updatedOpeningHours, null, 2));
      // console.log('2️⃣ prevInfo.openingHours:', JSON.stringify(prevInfo.openingHours, null, 2));
      return { ...prevInfo, openingHours: updatedOpeningHours };
    });
  };

  // todo: add logic checking if string converted to number form works fine (ex. '34ffj' -> NaN, '34' -> 34)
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

  const renderCurrentStepScreen = () => {
    switch (currentStepIndex) {
      case 0:
        return (
          <CoordinatesInfoContent
            initialPlaceCoordinates={place.coordinates}
            onUpdatePlaceCoordinates={onUpdatePlaceCoordinates}
            onNext={goToNextStep}
          />
        );
      case 1:
        return (
          <PlaceInfo
            submittedPlaceFullName={submittedPlace.name}
            placeName={place.name}
            placeAreaName={place.areaName}
            placeGeneralCategory={place.generalCategory}
            placeSpecificCategory={place.specificCategory}
            placeImageUrls={place.imageUrls}
            onChangePlaceName={onChangePlaceName}
            onUpdateCategories={onUpdateCategories}
            onAddImages={onAddImages}
            onDeleteImage={onDeleteImage}
            onReplaceImage={onReplaceImage}
            onDragEndImageInput={onDragEndImageInput}
            onNext={onPressNext} // or goToNextStep
          />
        );
      case 2:
        return (
          <FloorsOverview
            floors={place.floors}
            onAddFloor={onAddFloor}
            onDeleteFloor={onDeleteFloor}
            onEditFloor={onEditFloor}
            onEditFloorCode={onEditFloorCode}
            onDragEndFloorItem={onDragEndFloorItem}
            onNext={onPressNext}
          />
        );
      case 3:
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
            //
            hasBottomButton // !
            isSubmitting={isSubmitting} // !
            onPressSave={onPressSave} // !
            onPressSubmit={onPressSubmit} // !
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
      // headerTitleText={HEADER_TITLES[currentStepIndex]}
      headerTitleText={t(`add_place_form_review.${HEADER_TITLES[currentStepIndex]}`)}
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

      <LoadingModal
        isVisible={loading}
        // backgroundColor={'red'}
        opacity={0.5}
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
});

export default ReviewFormModal;
