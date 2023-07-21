import React, { useEffect, useMemo } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { Button, IconButton, Text } from '@atoms';
import { Screen } from '@organisms';
import { LoadingModal, PlaceDetailsContent } from '@templates';
import ReviewFormModal from './ReviewFormModal';
import { BOTTOM_INSET, defaultStyles, isProduction } from '@constants';
import { useToggle, useTranslation } from '@hooks';

import { useMutation, useQuery } from '@apollo/client';
import { DELETE_PLACE, GET_PENDING_PLACE, GET_RESTROOM_SUGGESTIONS } from '@gql';
import { getCleansedObject } from '@utils';
import { RestroomSuggestion } from '@types';

interface PendingPlaceDetailsScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

// let DELETE_PLACE_START_TIME: Date; // ! only used for logging time taken to fetch data

const PendingPlaceDetailsScreen: React.FC<PendingPlaceDetailsScreenProps> = ({ navigation, route }) => {
  const [showFormModal, toggleFormModal] = useToggle();
  const { t } = useTranslation();

  // const { placeId, placeName } = route.params;
  const { placeBasicInfo } = route.params;
  const {
    _id,
    name,
    // areaName,
    // generalCategory,
    // specificCategory,
    // coordinates,
    // imageUrls,
    // mainImageUrl,
    // restroomImages,
    // restroomFeatures,
    // locationCount,
    // createdAt,
    // updatedAt,
  } = placeBasicInfo;
  // console.log('PendingPlaceDetailsScreen:', name);

  const { loading, error, data, refetch } = useQuery(GET_PENDING_PLACE, {
    variables: { getPlaceId: _id },
    fetchPolicy: 'no-cache',
    onCompleted: () => {
      // console.log('✅ PendingPlaceDetailsScreen GET_PENDING_PLACE onCompleted', JSON.stringify(data, null, 2));
      // console.log('✅ PendingPlaceDetailsScreen GET_PENDING_PLACE onCompleted floors', JSON.stringify(data.getPlace.floors, null, 2));
    },
    onError: () => {
      // console.log('PendingPlaceDetailsScreen onError:', JSON.stringify(error, null, 2));
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PendingPlaceDetailsScreen GET_PENDING_PLACE onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  const {
    loading: loadingRestroomSuggestions,
    error: restroomSuggestionsError,
    data: restroomSuggestionsData,
    refetch: refetchRestroomSuggestions,
  } = useQuery(GET_RESTROOM_SUGGESTIONS, {
    variables: { placeId: _id },
    fetchPolicy: 'no-cache',
    onCompleted: () => {
      // console.log(
      //   '✅ PendingPlaceDetailsScreen GET_RESTROOM_SUGGESTIONS onCompleted',
      //   JSON.stringify(restroomSuggestionsData, null, 2),
      // );
    },
    onError: () => {
      // console.log(
      //   `PendingPlaceDetailsScreen GET_RESTROOM_SUGGESTIONS onError: ${restroomSuggestionsError?.message} | ${restroomSuggestionsError?.networkError?.result?.errors[0].message}`,
      // );
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PendingPlaceDetailsScreen GET_RESTROOM_SUGGESTIONS onError: ${restroomSuggestionsError?.message} | ${restroomSuggestionsError?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  const cleansedRestroomSuggestions: RestroomSuggestion[] = useMemo(() => {
    if (restroomSuggestionsData?.getRestroomSuggestions) {
      return getCleansedObject(restroomSuggestionsData.getRestroomSuggestions);
    }
    return []; // or any default value you want to use
  }, [restroomSuggestionsData?.getRestroomSuggestions]);

  const [deletePlace, { loading: deleteLoading, error: deleteError, data: deleteData }] = useMutation(DELETE_PLACE, {
    onCompleted: () => {
      // console.log('3 🗑️✅🗑️✅ DELETE_PLACE onCompleted 🗑️✅🗑️✅');
      // const DELETE_PLACE_END_TIME = new Date();
      // const DELETE_PLACE_SECONDS = (DELETE_PLACE_END_TIME.getTime() - DELETE_PLACE_START_TIME.getTime()) / 1000;
      // console.log('4 onCompleted DELETE_PLACE *********', DELETE_PLACE_SECONDS, 'SECONDS *********');
      // console.log('5 onCompleted deleteData:', JSON.stringify(deleteData, null, 2));
      Alert.alert('Success!', 'The submission has been deleted.', [
        {
          text: 'Close',
          onPress: () => {
            navigation.goBack(); // * go back from PendingPlaceDetailsScreen to AdminScreen
          },
        },
      ]);
    },
    onError: () => {
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PendingPlaceDetailsScreen deletePlace onError: ${deleteError?.message} | ${deleteError?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  // * Header-related useEffect
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          icon={'more_vertical'}
          buttonType={'text'}
          theme={'secondary'}
          onPress={onPressMoreOptionsButton}
          // buttonStyle={{ marginRight: 4, marginBottom: 8 }}
        />
      ),
    });
  }, [navigation]);

  const onPressMoreOptionsButton = () => {
    // console.log('1 onPressMoreOptionsButton:');
    Alert.alert(
      t('place_details_content.more_options_button_alert_title'),
      t('place_details_content.more_options_button_alert_message'),
      [
        { text: t('pending_place_details_screen.delete_submission'), onPress: onPressDelete },
        { text: t('common.cancel'), style: 'cancel' },
      ],
    );
  };

  const onPressDelete = () => {
    Alert.alert(
      t('pending_place_details_screen.delete_submission_alert_title'),
      t('pending_place_details_screen.delete_submission_alert_message'),
      [
        { text: t('common.delete'), onPress: deleteSubmission },
        { text: t('common.cancel'), style: 'cancel' },
      ],
    );
  };

  const deleteSubmission = async () => {
    // console.log('2 deleteSubmission:');
    try {
      // DELETE_PLACE_START_TIME = new Date();
      const result = await deletePlace({ variables: { deletePlaceId: _id } });
      // console.log('6 🎉 deleteSubmission result', JSON.stringify(result, null, 2));
    } catch (err) {
      if (isProduction) {
        Alert.alert(t('common.error_alert_message'));
      } else {
        Alert.alert(`PendingPlaceDetailsScreen deleteSubmission error: ${err}`);
        console.warn('8 ❌ deleteSubmission error', JSON.stringify(err, null, 2));
      }
    }
  };

  const onPressReviewPlace = () => {
    toggleFormModal(); // * show FormModal
  };

  const onPressTryAgain = () => {
    // console.log('onPressTryAgain:');
    refetch()
      .then(() => {
        // console.log('onPressTryAgain refetched');
      })
      .catch((err) => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `PlaceDetailsScreen refetch error: ${err?.message} | ${err?.networkError?.result?.errors[0].message}`,
        );
      });
  };

  if (loading || loadingRestroomSuggestions) {
    return (
      <Screen isContentCentered>
        <ActivityIndicator />
      </Screen>
    );
  }

  if (error || restroomSuggestionsError) {
    return (
      <Screen isContentCentered>
        <Text>Error</Text>
        <Button text={t('common.try_again')} onPress={onPressTryAgain} />
      </Screen>
    );
  }

  // todo: use cleansePendingPlace function in Backup Code page in Notion if assuming that the submitted place format is correct is risky
  const omitTypename = (key, value) => (key === '__typename' ? undefined : value);
  // const cleansedPendingPlace = JSON.parse(JSON.stringify(data.getPlace), omitTypename);
  const cleansedPendingPlace = JSON.parse(JSON.stringify({ ...data.getPlace, cheapestItem: undefined }), omitTypename); // todo: refactor or find a better way to implement this logic (we need cheapestItem in PlaceDetailsContent but not for ReviewFormModal)

  const { reviewState, publishState } = data.getPlace;
  // console.log('reviewState:', reviewState);
  // console.log('publishState:', publishState);

  // const isApprovedPlace: boolean = reviewState === 'approved' && publishState === 'published';
  // const isApprovedPlaceWithSuggestedEdits: boolean = reviewState === 'pending' && publishState === 'published';
  const isPendingPlace: boolean = reviewState === 'pending' && publishState === 'pending';

  return (
    <PlaceDetailsContent
      // place={data.getPlace}
      place={{ ...placeBasicInfo, ...data.getPlace }}
      restroomSuggestions={cleansedRestroomSuggestions}
      isAdmin
    >
      <LoadingModal isVisible={deleteLoading} opacity={0.5} />
      <View style={styles.review_place_button_wrapper}>
        <Button
          text={
            isPendingPlace
              ? t('pending_place_details_screen.review_place')
              : t('pending_place_details_screen.edit_place')
          }
          isFloating
          onPress={onPressReviewPlace}
          buttonStyle={styles.review_place_button}
        />
      </View>
      <>
        {showFormModal && (
          <ReviewFormModal
            // placeId={placeId}
            placeId={_id}
            submittedPlace={cleansedPendingPlace} // data.getPlace
            isVisible={showFormModal}
            onClose={toggleFormModal}
          />
        )}
      </>
    </PlaceDetailsContent>
  );
};

const styles = StyleSheet.create({
  review_place_button_wrapper: {
    position: 'absolute',
    right: 0,
    bottom: BOTTOM_INSET + 12, // or BOTTOM_INSET, BOTTOM_INSET + 30 // used to be just 24 before removing HomeTab
    left: 0,
    alignItems: 'center',
    // borderColor: 'red',
    // borderWidth: 1,
  },
  review_place_button: {
    // position: 'absolute',
    // right: 16,
    // bottom: 16,
  },
});

export default PendingPlaceDetailsScreen;
