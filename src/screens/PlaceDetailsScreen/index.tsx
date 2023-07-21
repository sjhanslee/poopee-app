import React from 'react';
import { ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useQuery } from '@apollo/client';
import { Button, Text } from '@atoms';
import { Screen } from '@organisms';
import { PlaceDetailsContent } from '@templates';
import { GET_PLACE } from '@gql';
import { colors, isProduction } from '@constants';
import { useTranslation } from '@hooks';

// todo: work on top images flatlist

interface PlaceDetailsScreenProps {
  //
}

const PlaceDetailsScreen = ({ navigation, route }) => {
  const { t } = useTranslation();

  // const { placeId, placeName } = route.params;
  const { placeBasicInfo } = route.params;
  const {
    _id,
    name,
    areaName,
    generalCategory,
    specificCategory,
    coordinates,
    imageUrls,
    mainImageUrl,
    restroomImages,
    restroomFeatures,
    locationCount,
    createdAt,
    updatedAt,
  } = placeBasicInfo;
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

  const { loading, error, data, refetch } = useQuery(GET_PLACE, {
    // variables: { getPlaceId: placeId },
    variables: { getPlaceId: _id },
    fetchPolicy: 'no-cache', // ! temp
    // returnPartialData: true,
    onCompleted: () => {
      // console.log('✅ PlaceDetailsScreen onCompleted', JSON.stringify(data, null, 2));
    },
    onError: () => {
      // console.log('PlaceDetailsScreen onError:', JSON.stringify(error, null, 4));
      Alert.alert(
        isProduction
          ? t('common.error_alert_message')
          : `PlaceDetailsScreen onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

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

  // const { id, floors, openStatus, openingHours, items, notes } = detailedPlaceInfo;

  if (loading) {
    return (
      <Screen isContentCentered>
        <ActivityIndicator />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen isContentCentered>
        <Text>Error</Text>
        <Button text={t('common.try_again')} onPress={onPressTryAgain} />
      </Screen>
    );
  }

  // const { specificCategory, imageUrls, floors, items } = data.getPlace;
  // const mainImageUrl = imageUrls[0];
  const { floors, items } = data.getPlace;
  const tempCheapestItem = { price: 3.5, currencyCode: 'USD' };
  const tempPricePoint = '$999';

  return <PlaceDetailsContent place={{ ...data.getPlace, ...placeBasicInfo }} />;
};

const styles = StyleSheet.create({});

export default PlaceDetailsScreen;
