import React from 'react';
import { ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { Text } from '@atoms';
import { Screen } from '@organisms';
import { PlaceDetailsContent } from '@templates';
import { colors } from '@constants';

import { useQuery } from '@apollo/client';
import { GET_PLACE } from '@gql';

// todo: work on top images flatlist

interface PlaceDetailsScreenProps {
  //
}

const PlaceDetailsScreen = ({ navigation, route }) => {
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

  const { loading, error, data } = useQuery(GET_PLACE, {
    // variables: { getPlaceId: placeId },
    variables: { getPlaceId: _id },
    onCompleted: () => {
      console.log('✅ PlaceDetailsScreen onCompleted', JSON.stringify(data, null, 2));
    },
    onError: () => {
      // console.log('PlaceDetailsScreen onError:', JSON.stringify(error, null, 4));
      Alert.alert(
        `PendingPlaceDetailsScreen onError: ${error?.message} | ${error?.networkError?.result?.errors[0].message}`,
      );
    },
  });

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
        <Text>ERROR</Text>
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
