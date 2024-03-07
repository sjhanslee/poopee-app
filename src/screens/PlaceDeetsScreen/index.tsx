import React, { useEffect, useMemo } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { NavigationProp, ParamListBase, RouteProp } from '@react-navigation/native';
import { useMutation, useQuery } from '@apollo/client';
import { Button, Divider, IconButton, Text } from '@atoms';
import { Screen } from '@organisms';
import { LoadingModal, PlaceDetailsContent } from '@templates';
import ReviewFormModal from '../PendingPlaceDetailsScreen/ReviewFormModal'; // todo: fix routing
import { BOTTOM_INSET, colors, isProduction } from '@constants';
import { useToggle, useTranslation } from '@hooks';
import { DELETE_PLACE, GET_PENDING_PLACE, GET_PLACE, GET_RESTROOM_SUGGESTIONS } from '@gql';
import { getCleansedObject } from '@utils';
import { RestroomSuggestion } from '@types';

// todo: fix import routing for ReviewFormModal
// todo: fix GraphQL queries (caching, delete lines related to passing previously fetched info via props AKA placeBasicInfo)

interface PlaceDeetsScreenProps {
  navigation: NavigationProp<ReactNavigation.RootParamList>;
  route: RouteProp<ParamListBase>;
}

// let DELETE_PLACE_START_TIME: Date; // ! only used for logging time taken to fetch data

const PlaceDeetsScreen: React.FC<PlaceDeetsScreenProps> = ({ navigation, route }) => {
  const [showFormModal, toggleFormModal] = useToggle();
  const { t } = useTranslation();

  // const { placeId, placeName } = route.params;
  const { placeBasicInfo, isAdmin } = route.params;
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
    openingHours,
    // createdAt,
    // updatedAt,
  } = placeBasicInfo;
  // console.log('PlaceDeetsScreen openingHours:', JSON.stringify(openingHours, null, 2));
  /* stuff I can also pass through route.params
      _id,
      name,
      areaName,
      generalCategory
      specificCategory
      coordinates
      imageUrls
      mainImageUrl
      restroomImages
      restroomFeatures
      locationCount
      createdAt
      updatedAt
  */
  // console.log('PlaceDeetsScreen isAdmin:', isAdmin);
  // console.log('PlaceDeetsScreen:', name);

  const { loading, error, data, refetch } = useQuery(isAdmin ? GET_PENDING_PLACE : GET_PLACE, {
    variables: { getPlaceId: _id },
    // fetchPolicy: isAdmin ? 'no-cache' : 'cache-first',
    fetchPolicy: 'no-cache', // ! temp
    onCompleted: () => {
      // console.log(
      //   '✅✅✅ PlaceDeetsScreen GET_PENDING_PLACE or GET_PLACE onCompleted isAdmin',
      // isAdmin,
      // JSON.stringify(data, null, 2),
      // );
      // console.log('✅ PlaceDeetsScreen GET_PENDING_PLACE or GET_PLACE onCompleted floors', JSON.stringify(data.getPlace.floors, null, 2));
    },
    onError: () => {
      // console.log('PlaceDeetsScreen onError:', JSON.stringify(error, null, 2));
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PlaceDeetsScreen GET_PENDING_PLACE or GET_PLACE onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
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
      //   '✅ PlaceDeetsScreen GET_RESTROOM_SUGGESTIONS onCompleted',
      //   JSON.stringify(restroomSuggestionsData, null, 2),
      // );
    },
    onError: () => {
      // console.log(
      //   `PlaceDeetsScreen GET_RESTROOM_SUGGESTIONS onError: ${restroomSuggestionsError?.message} | ${restroomSuggestionsError?.networkError?.result?.errors[0].message}`,
      // );
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PlaceDeetsScreen GET_RESTROOM_SUGGESTIONS onError: ${restroomSuggestionsError?.message} | ${restroomSuggestionsError?.networkError?.result?.errors[0].message}`,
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
            navigation.goBack(); // * go back from PlaceDeetsScreen to AdminScreen
          },
        },
      ]);
    },
    onError: () => {
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PlaceDeetsScreen deletePlace onError: ${deleteError?.message} | ${deleteError?.networkError?.result?.errors[0].message}`,
      );
    },
  });

  // * Header-related useEffect
  useEffect(() => {
    navigation.setOptions({
      headerRight: isAdmin
        ? () => (
            <IconButton
              icon={'more_vertical'}
              buttonType={'text'}
              theme={'secondary'}
              onPress={onPressMoreOptionsButton}
              // buttonStyle={{ marginRight: 4, marginBottom: 8 }}
              buttonStyle={[{ padding: 6, opacity: 0.7 }]}
              pressableStyle={{ marginRight: 8 }}
            />
          )
        : null,
    });
  }, [navigation]);

  const onPressMoreOptionsButton = () => {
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
        Alert.alert(`PlaceDeetsScreen deleteSubmission error: ${err}`);
        console.warn('8 ❌ deleteSubmission error', JSON.stringify(err, null, 2));
      }
    }
  };

  const onPressReviewPlace = () => {
    toggleFormModal(); // * show FormModal
  };

  const onPressTryAgain = () => {
    refetch()
      .then(() => {})
      .catch((err) => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `PlaceDeetsScreen refetch error: ${err?.message} | ${err?.networkError?.result?.errors[0].message}`,
        );
      });
  };

  const onCloseFormModal = () => {
    // console.log('onCloseFormModal:');
    refetch()
      .then(() => {
        // console.log('REFETCHED');
      })
      .catch((err) => {
        Alert.alert(
          isProduction
            ? t('common.error_alert_message')
            : `PlaceDeetsScreen onCloseFormModal refetch error: ${err?.message} | ${err?.networkError?.result?.errors[0].message}`,
        );
      });
    toggleFormModal();
  };

  if (loading || loadingRestroomSuggestions) {
    return (
      <View>
        <View style={[styles.skeleton, { height: 250 }]} />
        <View style={styles.skeleton_place_name_and_badges_wrapper}>
          <View style={[styles.skeleton, { height: 33.3, marginBottom: 16 }]} />
          <View style={[styles.skeleton, { height: 22, width: '80%', marginBottom: 12 }]} />
          <View style={[styles.skeleton, { height: 40, width: '90%', marginBottom: 12 }]} />
        </View>
        <Divider />
        <View style={[styles.skeleton, { height: 27.7, marginTop: 24, marginHorizontal: 16, marginBottom: 16 }]} />
        <View style={{ height: 150, backgroundColor: colors.LIGHTEST_GRAY }} />
      </View>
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

  // * from PendingPlaceDetailsScreen
  // todo: use cleansePendingPlace function in Backup Code page in Notion if assuming that the submitted place format is correct is risky
  const omitTypename = (key, value) => (key === '__typename' ? undefined : value);
  // const cleansedPendingPlace = JSON.parse(JSON.stringify(data.getPlace), omitTypename); // ! temporarily commented out
  // ! delete
  const cleansedPendingPlace = JSON.parse(
    JSON.stringify({
      openingHours, // getPendingPlace has openingHours; getPlace doesn't
      ...data.getPlace,
      cheapestItem: undefined,
    }),
    omitTypename,
  ); // todo: refactor or find a better way to implement this logic (we need cheapestItem in PlaceDetailsContent but not for ReviewFormModal)

  const { reviewState, publishState } = data.getPlace;
  // const isApprovedPlace: boolean = reviewState === 'approved' && publishState === 'published';
  // const isApprovedPlaceWithSuggestedEdits: boolean = reviewState === 'pending' && publishState === 'published';
  const isPendingPlace: boolean = reviewState === 'pending' && publishState === 'pending';

  return (
    <PlaceDetailsContent
      // place={data.getPlace}
      place={{ ...placeBasicInfo, ...data.getPlace }}
      restroomSuggestions={cleansedRestroomSuggestions}
      isAdmin={isAdmin}
    >
      {isAdmin && (
        <>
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
          {showFormModal && (
            <ReviewFormModal
              // placeId={placeId}
              placeId={_id}
              submittedPlace={cleansedPendingPlace} // data.getPlace
              isVisible={showFormModal}
              onClose={onCloseFormModal}
            />
          )}
        </>
      )}
    </PlaceDetailsContent>
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.LIGHTEST_GRAY,
  },
  skeleton_place_name_and_badges_wrapper: {
    marginTop: 24,
    marginHorizontal: 16,
  },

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

export default PlaceDeetsScreen;
